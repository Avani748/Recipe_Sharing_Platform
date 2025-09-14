import { Request, Response } from 'express';
import { dbUtils } from '../database/init';
import { AuthRequest } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';

// Calculate BMR (Basal Metabolic Rate) using Mifflin-St Jeor Equation
const calculateBMR = (weight: number, height: number, age: number, gender: string): number => {
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
};

// Calculate TDEE (Total Daily Energy Expenditure)
const calculateTDEE = (bmr: number, activityLevel: string): number => {
  const activityMultipliers = {
    sedentary: 1.2,
    lightly_active: 1.375,
    moderately_active: 1.55,
    very_active: 1.725,
    extremely_active: 1.9
  };
  
  return bmr * (activityMultipliers[activityLevel as keyof typeof activityMultipliers] || 1.2);
};

// Calculate daily calorie goal based on health goals
const calculateCalorieGoal = (tdee: number, healthGoals: string): number => {
  if (healthGoals?.toLowerCase().includes('weight loss') || healthGoals?.toLowerCase().includes('lose weight')) {
    return Math.round(tdee - 500); // 500 calorie deficit for 1 lb/week loss
  } else if (healthGoals?.toLowerCase().includes('muscle gain') || healthGoals?.toLowerCase().includes('gain weight')) {
    return Math.round(tdee + 300); // 300 calorie surplus for muscle gain
  } else {
    return Math.round(tdee); // Maintain weight
  }
};

// Calculate macronutrient goals
const calculateMacroGoals = (calorieGoal: number) => {
  const proteinGoal = Math.round(calorieGoal * 0.25 / 4); // 25% of calories from protein
  const carbGoal = Math.round(calorieGoal * 0.45 / 4); // 45% of calories from carbs
  const fatGoal = Math.round(calorieGoal * 0.30 / 9); // 30% of calories from fat
  const fiberGoal = Math.round(calorieGoal / 1000 * 14); // 14g fiber per 1000 calories
  
  return {
    proteinGoal,
    carbGoal,
    fatGoal,
    fiberGoal
  };
};

// @desc    Calculate and save user health profile
// @route   POST /api/health/calculate-profile
// @access  Private
export const calculateHealthProfile = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { heightCm, weightKg, age, gender, activityLevel, healthGoals } = req.body;
  
  if (!heightCm || !weightKg || !age || !gender || !activityLevel) {
    return res.status(400).json({
      success: false,
      error: 'Height, weight, age, gender, and activity level are required'
    });
  }

  // Calculate health metrics
  const bmr = calculateBMR(weightKg, heightCm, age, gender);
  const tdee = calculateTDEE(bmr, activityLevel);
  const dailyCalorieGoal = calculateCalorieGoal(tdee, healthGoals);
  const macroGoals = calculateMacroGoals(dailyCalorieGoal);

  // Save or update health profile
  const existingProfile = await dbUtils.get(
    'SELECT id FROM user_health_profiles WHERE user_id = ?',
    [req.user!.id]
  );

  if (existingProfile) {
    await dbUtils.run(
      `UPDATE user_health_profiles 
       SET bmr = ?, tdee = ?, daily_calorie_goal = ?, protein_goal = ?, carb_goal = ?, fat_goal = ?, fiber_goal = ?, updated_at = CURRENT_TIMESTAMP
       WHERE user_id = ?`,
      [bmr, tdee, dailyCalorieGoal, macroGoals.proteinGoal, macroGoals.carbGoal, macroGoals.fatGoal, macroGoals.fiberGoal, req.user!.id]
    );
  } else {
    await dbUtils.run(
      `INSERT INTO user_health_profiles (user_id, bmr, tdee, daily_calorie_goal, protein_goal, carb_goal, fat_goal, fiber_goal)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [req.user!.id, bmr, tdee, dailyCalorieGoal, macroGoals.proteinGoal, macroGoals.carbGoal, macroGoals.fatGoal, macroGoals.fiberGoal]
    );
  }

  // Update user profile with health data
  await dbUtils.run(
    `UPDATE users 
     SET height_cm = ?, weight_kg = ?, age = ?, gender = ?, activity_level = ?, health_goals = ?, updated_at = CURRENT_TIMESTAMP
     WHERE id = ?`,
    [heightCm, weightKg, age, gender, activityLevel, healthGoals, req.user!.id]
  );

  return res.json({
    success: true,
    data: {
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      dailyCalorieGoal,
      macroGoals
    }
  });
});

// @desc    Get user health profile
// @route   GET /api/health/profile
// @access  Private
export const getHealthProfile = asyncHandler(async (req: AuthRequest, res: Response) => {
  const profile = await dbUtils.get(
    'SELECT * FROM user_health_profiles WHERE user_id = ?',
    [req.user!.id]
  );

  const user = await dbUtils.get(
    'SELECT height_cm, weight_kg, age, gender, activity_level, health_goals FROM users WHERE id = ?',
    [req.user!.id]
  );

  return res.json({
    success: true,
    data: {
      profile,
      user
    }
  });
});

// @desc    Generate AI diet recommendations
// @route   GET /api/health/recommendations
// @access  Private
export const getDietRecommendations = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await dbUtils.get(
    'SELECT height_cm, weight_kg, age, gender, activity_level, dietary_preferences, health_goals FROM users WHERE id = ?',
    [req.user!.id]
  );

  const profile = await dbUtils.get(
    'SELECT * FROM user_health_profiles WHERE user_id = ?',
    [req.user!.id]
  );

  if (!user || !profile) {
    return res.status(404).json({
      success: false,
      error: 'Health profile not found. Please complete your health information first.'
    });
  }

  // Generate personalized recommendations based on user data
  const recommendations = [];

  // BMI calculation
  const bmi = user.weight_kg / Math.pow(user.height_cm / 100, 2);
  
  if (bmi < 18.5) {
    recommendations.push({
      type: 'nutrition',
      title: 'Underweight - Focus on Healthy Weight Gain',
      description: 'Consider increasing your calorie intake with nutrient-dense foods. Focus on lean proteins, healthy fats, and complex carbohydrates.',
      priority: 1
    });
  } else if (bmi > 25) {
    recommendations.push({
      type: 'nutrition',
      title: 'Overweight - Focus on Healthy Weight Loss',
      description: 'Aim for a moderate calorie deficit. Focus on whole foods, lean proteins, and plenty of vegetables.',
      priority: 1
    });
  }

  // Activity level recommendations
  if (user.activity_level === 'sedentary') {
    recommendations.push({
      type: 'lifestyle',
      title: 'Increase Physical Activity',
      description: 'Start with light activities like walking or gentle stretching. Even 30 minutes daily can improve your health.',
      priority: 2
    });
  }

  // Dietary preference recommendations
  if (user.dietary_preferences) {
    const preferences = user.dietary_preferences.toLowerCase();
    
    if (preferences.includes('vegetarian') || preferences.includes('vegan')) {
      recommendations.push({
        type: 'nutrition',
        title: 'Plant-Based Protein Sources',
        description: 'Include legumes, quinoa, nuts, and seeds to meet your protein needs. Consider B12 supplementation.',
        priority: 2
      });
    }
    
    if (preferences.includes('keto')) {
      recommendations.push({
        type: 'nutrition',
        title: 'Keto-Friendly Foods',
        description: 'Focus on healthy fats like avocados, olive oil, and nuts. Monitor your carb intake carefully.',
        priority: 2
      });
    }
  }

  // Health goals recommendations
  if (user.health_goals) {
    const goals = user.health_goals.toLowerCase();
    
    if (goals.includes('muscle') || goals.includes('strength')) {
      recommendations.push({
        type: 'nutrition',
        title: 'Muscle Building Nutrition',
        description: 'Consume 1.6-2.2g protein per kg body weight. Include resistance training and adequate rest.',
        priority: 1
      });
    }
    
    if (goals.includes('energy') || goals.includes('vitality')) {
      recommendations.push({
        type: 'nutrition',
        title: 'Energy-Boosting Foods',
        description: 'Focus on complex carbohydrates, iron-rich foods, and stay hydrated throughout the day.',
        priority: 2
      });
    }
  }

  // Save recommendations to database
  for (const rec of recommendations) {
    await dbUtils.run(
      `INSERT OR REPLACE INTO diet_recommendations (user_id, recommendation_type, title, description, priority)
       VALUES (?, ?, ?, ?, ?)`,
      [req.user!.id, rec.type, rec.title, rec.description, rec.priority]
    );
  }

  return res.json({
    success: true,
    data: {
      recommendations,
      bmi: Math.round(bmi * 10) / 10,
      profile
    }
  });
});

// @desc    Get user meal plan for a specific date
// @route   GET /api/health/meal-plan/:date
// @access  Private
export const getMealPlan = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { date } = req.params;
  
  const mealPlan = await dbUtils.all(
    `SELECT ump.*, r.title as recipe_title, r.image_url, r.prep_time, r.cook_time
     FROM user_meal_plans ump
     LEFT JOIN recipes r ON ump.recipe_id = r.id
     WHERE ump.user_id = ? AND ump.date = ?
     ORDER BY ump.meal_type`,
    [req.user!.id, date]
  );

  return res.json({
    success: true,
    data: mealPlan
  });
});

// @desc    Add recipe to meal plan
// @route   POST /api/health/meal-plan
// @access  Private
export const addToMealPlan = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { date, mealType, recipeId } = req.body;
  
  if (!date || !mealType || !recipeId) {
    return res.status(400).json({
      success: false,
      error: 'Date, meal type, and recipe ID are required'
    });
  }

  // Get recipe nutrition info
  const recipe = await dbUtils.get(
    'SELECT n.calories, n.protein, n.carbohydrates, n.fat FROM recipes r LEFT JOIN nutrition n ON r.id = n.recipe_id WHERE r.id = ?',
    [recipeId]
  );

  if (!recipe) {
    return res.status(404).json({
      success: false,
      error: 'Recipe not found'
    });
  }

  // Insert or update meal plan entry
  await dbUtils.run(
    `INSERT OR REPLACE INTO user_meal_plans (user_id, date, meal_type, recipe_id, calories, protein, carbs, fat)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      req.user!.id, 
      date, 
      mealType, 
      recipeId, 
      recipe.calories || 0, 
      recipe.protein || 0, 
      recipe.carbohydrates || 0, 
      recipe.fat || 0
    ]
  );

  return res.json({
    success: true,
    message: 'Recipe added to meal plan successfully'
  });
});

// @desc    Get nutrition summary for a date range
// @route   GET /api/health/nutrition-summary
// @access  Private
export const getNutritionSummary = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { startDate, endDate } = req.query;
  
  if (!startDate || !endDate) {
    return res.status(400).json({
      success: false,
      error: 'Start date and end date are required'
    });
  }

  const summary = await dbUtils.get(
    `SELECT 
       SUM(calories) as total_calories,
       SUM(protein) as total_protein,
       SUM(carbs) as total_carbs,
       SUM(fat) as total_fat,
       COUNT(DISTINCT date) as days_tracked
     FROM user_meal_plans 
     WHERE user_id = ? AND date BETWEEN ? AND ?`,
    [req.user!.id, startDate, endDate]
  );

  const profile = await dbUtils.get(
    'SELECT daily_calorie_goal, protein_goal, carb_goal, fat_goal FROM user_health_profiles WHERE user_id = ?',
    [req.user!.id]
  );

  return res.json({
    success: true,
    data: {
      summary,
      goals: profile,
      averageDaily: {
        calories: summary.total_calories ? Math.round(summary.total_calories / summary.days_tracked) : 0,
        protein: summary.total_protein ? Math.round(summary.total_protein / summary.days_tracked) : 0,
        carbs: summary.total_carbs ? Math.round(summary.total_carbs / summary.days_tracked) : 0,
        fat: summary.total_fat ? Math.round(summary.total_fat / summary.days_tracked) : 0
      }
    }
  });
});
