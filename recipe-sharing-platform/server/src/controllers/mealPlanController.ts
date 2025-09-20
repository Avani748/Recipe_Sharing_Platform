import { Request, Response } from 'express';
import { dbUtils } from '../database/init';
import { AuthRequest } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';

// @desc    Get user's meal plans
// @route   GET /api/meal-plans
// @access  Private
export const getUserMealPlans = asyncHandler(async (req: AuthRequest, res: Response) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const offset = (page - 1) * limit;

  const mealPlans = await dbUtils.all(`
    SELECT * FROM meal_plans 
    WHERE user_id = ? 
    ORDER BY start_date DESC
    LIMIT ? OFFSET ?
  `, [req.user!.id, limit, offset]);

  const totalResult = await dbUtils.get(
    'SELECT COUNT(*) as total FROM meal_plans WHERE user_id = ?',
    [req.user!.id]
  );

  const total = totalResult.total;
  const totalPages = Math.ceil(total / limit);

  return res.json({
    success: true,
    data: {
      mealPlans,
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

// @desc    Get single meal plan with recipes
// @route   GET /api/meal-plans/:id
// @access  Private
export const getMealPlan = asyncHandler(async (req: AuthRequest, res: Response) => {
  const mealPlanId = req.params.id;

  // Get meal plan
  const mealPlan = await dbUtils.get(`
    SELECT * FROM meal_plans 
    WHERE id = ? AND user_id = ?
  `, [mealPlanId, req.user!.id]);

  if (!mealPlan) {
    return res.status(404).json({
      success: false,
      error: 'Meal plan not found'
    });
  }

  // Get meal plan recipes with recipe details
  const mealPlanRecipes = await dbUtils.all(`
    SELECT 
      mpr.*,
      r.title as recipe_title,
      r.description as recipe_description,
      r.prep_time,
      r.cook_time,
      r.servings as recipe_servings,
      r.difficulty,
      r.image_url,
      u.username as author_username
    FROM meal_plan_recipes mpr
    JOIN recipes r ON mpr.recipe_id = r.id
    LEFT JOIN users u ON r.author_id = u.id
    WHERE mpr.meal_plan_id = ?
    ORDER BY mpr.day_of_week, mpr.meal_type
  `, [mealPlanId]);

  return res.json({
    success: true,
    data: {
      ...mealPlan,
      recipes: mealPlanRecipes
    }
  });
});

// @desc    Create new meal plan
// @route   POST /api/meal-plans
// @access  Private
export const createMealPlan = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { name, description, startDate, endDate, recipes } = req.body;

  if (!name || !startDate || !endDate) {
    return res.status(400).json({
      success: false,
      error: 'Name, start date, and end date are required'
    });
  }

  try {
    // Create meal plan
    const mealPlanResult = await dbUtils.run(`
      INSERT INTO meal_plans (user_id, name, description, start_date, end_date)
      VALUES (?, ?, ?, ?, ?)
    `, [req.user!.id, name, description || null, startDate, endDate]);

    const mealPlanId = mealPlanResult.lastID;

    // Add recipes to meal plan
    if (recipes && Array.isArray(recipes)) {
      for (const recipe of recipes) {
        await dbUtils.run(`
          INSERT INTO meal_plan_recipes (meal_plan_id, recipe_id, meal_type, day_of_week, servings, notes)
          VALUES (?, ?, ?, ?, ?, ?)
        `, [
          mealPlanId,
          recipe.recipeId,
          recipe.mealType,
          recipe.dayOfWeek,
          recipe.servings || 1,
          recipe.notes || null
        ]);
      }
    }

    // Get created meal plan
    const mealPlan = await dbUtils.get(`
      SELECT * FROM meal_plans WHERE id = ?
    `, [mealPlanId]);

    return res.status(201).json({
      success: true,
      data: { mealPlan }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Failed to create meal plan'
    });
  }
});

// @desc    Update meal plan
// @route   PUT /api/meal-plans/:id
// @access  Private
export const updateMealPlan = asyncHandler(async (req: AuthRequest, res: Response) => {
  const mealPlanId = req.params.id;
  const { name, description, startDate, endDate, recipes } = req.body;

  // Check if meal plan exists and belongs to user
  const existingMealPlan = await dbUtils.get(`
    SELECT * FROM meal_plans 
    WHERE id = ? AND user_id = ?
  `, [mealPlanId, req.user!.id]);

  if (!existingMealPlan) {
    return res.status(404).json({
      success: false,
      error: 'Meal plan not found'
    });
  }

  try {
    // Update meal plan
    await dbUtils.run(`
      UPDATE meal_plans SET
        name = COALESCE(?, name),
        description = COALESCE(?, description),
        start_date = COALESCE(?, start_date),
        end_date = COALESCE(?, end_date),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [name, description, startDate, endDate, mealPlanId]);

    // Update recipes if provided
    if (recipes && Array.isArray(recipes)) {
      // Delete existing recipes
      await dbUtils.run('DELETE FROM meal_plan_recipes WHERE meal_plan_id = ?', [mealPlanId]);

      // Add new recipes
      for (const recipe of recipes) {
        await dbUtils.run(`
          INSERT INTO meal_plan_recipes (meal_plan_id, recipe_id, meal_type, day_of_week, servings, notes)
          VALUES (?, ?, ?, ?, ?, ?)
        `, [
          mealPlanId,
          recipe.recipeId,
          recipe.mealType,
          recipe.dayOfWeek,
          recipe.servings || 1,
          recipe.notes || null
        ]);
      }
    }

    // Get updated meal plan
    const mealPlan = await dbUtils.get(`
      SELECT * FROM meal_plans WHERE id = ?
    `, [mealPlanId]);

    return res.json({
      success: true,
      data: { mealPlan }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Failed to update meal plan'
    });
  }
});

// @desc    Delete meal plan
// @route   DELETE /api/meal-plans/:id
// @access  Private
export const deleteMealPlan = asyncHandler(async (req: AuthRequest, res: Response) => {
  const mealPlanId = req.params.id;

  const result = await dbUtils.run(`
    DELETE FROM meal_plans 
    WHERE id = ? AND user_id = ?
  `, [mealPlanId, req.user!.id]);

  if (result.changes === 0) {
    return res.status(404).json({
      success: false,
      error: 'Meal plan not found'
    });
  }

  return res.json({
    success: true,
    message: 'Meal plan deleted successfully'
  });
});

// @desc    Get diet templates
// @route   GET /api/meal-plans/templates
// @access  Public
export const getDietTemplates = asyncHandler(async (req: Request, res: Response) => {
  const templates = await dbUtils.all(`
    SELECT * FROM diet_templates 
    ORDER BY difficulty, duration_days
  `);

  return res.json({
    success: true,
    data: { templates }
  });
});

// @desc    Get diet template details
// @route   GET /api/meal-plans/templates/:id
// @access  Public
export const getDietTemplate = asyncHandler(async (req: Request, res: Response) => {
  const templateId = req.params.id;

  const template = await dbUtils.get(`
    SELECT * FROM diet_templates WHERE id = ?
  `, [templateId]);

  if (!template) {
    return res.status(404).json({
      success: false,
      error: 'Diet template not found'
    });
  }

  const templateMeals = await dbUtils.all(`
    SELECT * FROM diet_template_meals 
    WHERE template_id = ?
    ORDER BY day_number, meal_type
  `, [templateId]);

  return res.json({
    success: true,
    data: {
      ...template,
      meals: templateMeals
    }
  });
});

// @desc    Create meal plan from template
// @route   POST /api/meal-plans/from-template/:templateId
// @access  Private
export const createMealPlanFromTemplate = asyncHandler(async (req: AuthRequest, res: Response) => {
  const templateId = req.params.templateId;
  const { name, startDate } = req.body;

  if (!name || !startDate) {
    return res.status(400).json({
      success: false,
      error: 'Name and start date are required'
    });
  }

  // Get template
  const template = await dbUtils.get(`
    SELECT * FROM diet_templates WHERE id = ?
  `, [templateId]);

  if (!template) {
    return res.status(404).json({
      success: false,
      error: 'Diet template not found'
    });
  }

  // Calculate end date
  const start = new Date(startDate);
  const end = new Date(start);
  end.setDate(start.getDate() + template.duration_days - 1);

  try {
    // Create meal plan from template
    const mealPlanResult = await dbUtils.run(`
      INSERT INTO meal_plans (user_id, name, description, start_date, end_date, is_template)
      VALUES (?, ?, ?, ?, ?, 1)
    `, [req.user!.id, name, template.description, startDate, end.toISOString().split('T')[0]]);

    const mealPlanId = mealPlanResult.lastID;

    // Get template meals
    const templateMeals = await dbUtils.all(`
      SELECT * FROM diet_template_meals 
      WHERE template_id = ?
      ORDER BY day_number, meal_type
    `, [templateId]);

    // Add template meals to meal plan
    for (const meal of templateMeals) {
      await dbUtils.run(`
        INSERT INTO meal_plan_recipes (meal_plan_id, recipe_id, meal_type, day_of_week, servings, notes)
        VALUES (?, ?, ?, ?, ?, ?)
      `, [
        mealPlanId,
        0, // No specific recipe assigned yet
        meal.meal_type,
        meal.day_number,
        1,
        meal.recipe_suggestions || null
      ]);
    }

    const mealPlan = await dbUtils.get(`
      SELECT * FROM meal_plans WHERE id = ?
    `, [mealPlanId]);

    return res.status(201).json({
      success: true,
      data: { mealPlan }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Failed to create meal plan from template'
    });
  }
});

// @desc    Get meal plan nutritional summary
// @route   GET /api/meal-plans/:id/nutrition
// @access  Private
export const getMealPlanNutrition = asyncHandler(async (req: AuthRequest, res: Response) => {
  const mealPlanId = req.params.id;

  // Check if meal plan exists and belongs to user
  const mealPlan = await dbUtils.get(`
    SELECT * FROM meal_plans 
    WHERE id = ? AND user_id = ?
  `, [mealPlanId, req.user!.id]);

  if (!mealPlan) {
    return res.status(404).json({
      success: false,
      error: 'Meal plan not found'
    });
  }

  // Get nutritional summary
  const nutritionSummary = await dbUtils.get(`
    SELECT 
      SUM(n.calories * mpr.servings) as total_calories,
      SUM(n.protein * mpr.servings) as total_protein,
      SUM(n.carbohydrates * mpr.servings) as total_carbohydrates,
      SUM(n.fat * mpr.servings) as total_fat,
      SUM(n.fiber * mpr.servings) as total_fiber,
      SUM(n.sugar * mpr.servings) as total_sugar,
      SUM(n.sodium * mpr.servings) as total_sodium,
      SUM(n.cholesterol * mpr.servings) as total_cholesterol
    FROM meal_plan_recipes mpr
    JOIN recipes r ON mpr.recipe_id = r.id
    LEFT JOIN nutrition n ON r.id = n.recipe_id
    WHERE mpr.meal_plan_id = ?
  `, [mealPlanId]);

  return res.json({
    success: true,
    data: {
      nutrition: nutritionSummary,
      mealPlan: {
        startDate: mealPlan.start_date,
        endDate: mealPlan.end_date,
        durationDays: Math.ceil((new Date(mealPlan.end_date).getTime() - new Date(mealPlan.start_date).getTime()) / (1000 * 60 * 60 * 24)) + 1
      }
    }
  });
});
