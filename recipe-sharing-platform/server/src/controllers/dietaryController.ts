import { Request, Response } from 'express';
import { dbUtils } from '../database/init';
import { AuthRequest } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';

// @desc    Get user's dietary preferences
// @route   GET /api/dietary/preferences
// @access  Private
export const getUserDietaryPreferences = asyncHandler(async (req: AuthRequest, res: Response) => {
  const preferences = await dbUtils.all(`
    SELECT * FROM user_dietary_preferences 
    WHERE user_id = ? 
    ORDER BY preference_type, preference_name
  `, [req.user!.id]);

  res.json({
    success: true,
    data: { preferences }
  });
});

// @desc    Add dietary preference
// @route   POST /api/dietary/preferences
// @access  Private
export const addDietaryPreference = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { preferenceType, preferenceName, severity = 'moderate' } = req.body;

  if (!preferenceType || !preferenceName) {
    return res.status(400).json({
      success: false,
      error: 'Preference type and name are required'
    });
  }

  const validTypes = ['allergy', 'intolerance', 'diet', 'avoid'];
  const validSeverities = ['mild', 'moderate', 'severe'];

  if (!validTypes.includes(preferenceType)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid preference type'
    });
  }

  if (!validSeverities.includes(severity)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid severity level'
    });
  }

  try {
    const result = await dbUtils.run(`
      INSERT INTO user_dietary_preferences (user_id, preference_type, preference_name, severity)
      VALUES (?, ?, ?, ?)
    `, [req.user!.id, preferenceType, preferenceName, severity]);

    const preference = await dbUtils.get(`
      SELECT * FROM user_dietary_preferences WHERE id = ?
    `, [result.lastID]);

    return res.status(201).json({
      success: true,
      data: { preference }
    });
  } catch (error: any) {
    if (error.message.includes('UNIQUE constraint failed')) {
      return res.status(400).json({
        success: false,
        error: 'This dietary preference already exists'
      });
    }
    throw error;
  }
});

// @desc    Update dietary preference
// @route   PUT /api/dietary/preferences/:id
// @access  Private
export const updateDietaryPreference = asyncHandler(async (req: AuthRequest, res: Response) => {
  const preferenceId = req.params.id;
  const { preferenceType, preferenceName, severity } = req.body;

  // Check if preference exists and belongs to user
  const existingPreference = await dbUtils.get(`
    SELECT * FROM user_dietary_preferences 
    WHERE id = ? AND user_id = ?
  `, [preferenceId, req.user!.id]);

  if (!existingPreference) {
    return res.status(404).json({
      success: false,
      error: 'Dietary preference not found'
    });
  }

  const validTypes = ['allergy', 'intolerance', 'diet', 'avoid'];
  const validSeverities = ['mild', 'moderate', 'severe'];

  if (preferenceType && !validTypes.includes(preferenceType)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid preference type'
    });
  }

  if (severity && !validSeverities.includes(severity)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid severity level'
    });
  }

  try {
    await dbUtils.run(`
      UPDATE user_dietary_preferences SET
        preference_type = COALESCE(?, preference_type),
        preference_name = COALESCE(?, preference_name),
        severity = COALESCE(?, severity)
      WHERE id = ?
    `, [preferenceType, preferenceName, severity, preferenceId]);

    const updatedPreference = await dbUtils.get(`
      SELECT * FROM user_dietary_preferences WHERE id = ?
    `, [preferenceId]);

    return res.json({
      success: true,
      data: { preference: updatedPreference }
    });
  } catch (error: any) {
    if (error.message.includes('UNIQUE constraint failed')) {
      return res.status(400).json({
        success: false,
        error: 'This dietary preference already exists'
      });
    }
    throw error;
  }
});

// @desc    Delete dietary preference
// @route   DELETE /api/dietary/preferences/:id
// @access  Private
export const deleteDietaryPreference = asyncHandler(async (req: AuthRequest, res: Response) => {
  const preferenceId = req.params.id;

  const result = await dbUtils.run(`
    DELETE FROM user_dietary_preferences 
    WHERE id = ? AND user_id = ?
  `, [preferenceId, req.user!.id]);

  if (result.changes === 0) {
    return res.status(404).json({
      success: false,
      error: 'Dietary preference not found'
    });
  }

  return res.json({
    success: true,
    message: 'Dietary preference deleted successfully'
  });
});

// @desc    Get recipes filtered by user's dietary preferences
// @route   GET /api/dietary/recipes
// @access  Private
export const getDietaryFilteredRecipes = asyncHandler(async (req: AuthRequest, res: Response) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const offset = (page - 1) * limit;

  // Get user's dietary preferences
  const preferences = await dbUtils.all(`
    SELECT preference_type, preference_name, severity 
    FROM user_dietary_preferences 
    WHERE user_id = ?
  `, [req.user!.id]);

  if (preferences.length === 0) {
    return res.json({
      success: true,
      data: {
        recipes: [],
        pagination: {
          page,
          limit,
          total: 0,
          totalPages: 0,
          hasNext: false,
          hasPrev: false
        }
      }
    });
  }

  // Build exclusion conditions based on preferences
  const exclusionConditions = [];
  const params = [];

  for (const pref of preferences) {
    if (pref.preference_type === 'allergy' || pref.preference_type === 'intolerance') {
      // Exclude recipes that contain allergens
      exclusionConditions.push(`
        r.id NOT IN (
          SELECT DISTINCT ra.recipe_id 
          FROM recipe_allergens ra 
          WHERE ra.allergen_name = ?
        )
      `);
      params.push(pref.preference_name);

      // Also exclude recipes with ingredients that might contain the allergen
      exclusionConditions.push(`
        r.id NOT IN (
          SELECT DISTINCT i.recipe_id 
          FROM ingredients i 
          WHERE LOWER(i.name) LIKE ?
        )
      `);
      params.push(`%${pref.preference_name.toLowerCase()}%`);
    }
  }

  // Build WHERE clause
  const whereClause = exclusionConditions.length > 0 
    ? `WHERE ${exclusionConditions.join(' AND ')}`
    : '';

  // Get recipes that match dietary preferences
  const recipes = await dbUtils.all(`
    SELECT 
      r.*,
      u.username as author_username,
      u.profile_image as author_profile_image,
      c.name as category_name,
      AVG(rr.rating) as avg_rating,
      COUNT(rr.id) as rating_count,
      COUNT(DISTINCT rc.id) as comment_count
    FROM recipes r
    LEFT JOIN users u ON r.author_id = u.id
    LEFT JOIN categories c ON r.category_id = c.id
    LEFT JOIN recipe_ratings rr ON r.id = rr.recipe_id
    LEFT JOIN recipe_comments rc ON r.id = rc.recipe_id
    ${whereClause}
    GROUP BY r.id
    ORDER BY r.created_at DESC
    LIMIT ? OFFSET ?
  `, [...params, limit, offset]);

  // Get total count
  const totalResult = await dbUtils.get(`
    SELECT COUNT(DISTINCT r.id) as total
    FROM recipes r
    ${whereClause}
  `, params);

  const total = totalResult.total;
  const totalPages = Math.ceil(total / limit);

  // Keep relative URLs for Vite proxy and map column names
  recipes.forEach((recipe: any) => {
    if (recipe.image_url && recipe.image_url.startsWith('http')) {
      const url = new URL(recipe.image_url);
      recipe.image_url = url.pathname;
    }
    recipe.prepTime = recipe.prep_time;
    recipe.cookTime = recipe.cook_time;
  });

  return res.json({
    success: true,
    data: {
      recipes,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    }
  });
});

// @desc    Get common allergens and dietary preferences
// @route   GET /api/dietary/common
// @access  Public
export const getCommonDietaryPreferences = asyncHandler(async (req: Request, res: Response) => {
  const commonPreferences = {
    allergies: [
      'nuts', 'peanuts', 'tree nuts', 'almonds', 'walnuts', 'cashews',
      'dairy', 'milk', 'eggs', 'soy', 'wheat', 'gluten', 'fish',
      'shellfish', 'sesame', 'mustard', 'sulfites'
    ],
    intolerances: [
      'lactose', 'gluten', 'fructose', 'histamine', 'fodmaps',
      'artificial sweeteners', 'food additives', 'preservatives'
    ],
    diets: [
      'vegetarian', 'vegan', 'keto', 'paleo', 'mediterranean',
      'whole30', 'low-carb', 'low-fat', 'high-protein', 'dash',
      'intermittent fasting', 'raw food', 'alkaline'
    ],
    avoid: [
      'processed foods', 'refined sugar', 'artificial colors',
      'artificial flavors', 'trans fats', 'high sodium',
      'gmo foods', 'pesticides', 'antibiotics'
    ]
  };

  return res.json({
    success: true,
    data: commonPreferences
  });
});
