import React, { useState, useEffect } from 'react';
import { Apple, Target, TrendingUp, Zap, Droplets, Activity, CheckCircle } from 'lucide-react';

interface NutritionData {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
  sodium: number;
  cholesterol: number;
}

interface MealNutrition {
  mealType: string;
  nutrition: NutritionData;
  recipes: string[];
}

interface NutritionTrackerProps {
  mealPlans: any[];
}

const NutritionTracker: React.FC<NutritionTrackerProps> = ({ mealPlans }) => {
  const [dailyNutrition, setDailyNutrition] = useState<NutritionData>({
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
    sugar: 0,
    sodium: 0,
    cholesterol: 0
  });

  const [mealBreakdown, setMealBreakdown] = useState<MealNutrition[]>([]);
  const [goals, setGoals] = useState<NutritionData>({
    calories: 2000,
    protein: 150,
    carbs: 250,
    fat: 65,
    fiber: 25,
    sugar: 50,
    sodium: 2300,
    cholesterol: 300
  });

  // Mock nutrition data for different meal types
  const getNutritionForMeal = (mealType: string, recipeTitle: string): NutritionData => {
    const nutritionMap: { [key: string]: { [key: string]: NutritionData } } = {
      breakfast: {
        'Avocado Toast': { calories: 320, protein: 12, carbs: 35, fat: 18, fiber: 8, sugar: 3, sodium: 400, cholesterol: 0 },
        'Poha': { calories: 280, protein: 8, carbs: 45, fat: 6, fiber: 3, sugar: 8, sodium: 350, cholesterol: 0 },
        'Idli Sambar': { calories: 250, protein: 10, carbs: 40, fat: 4, fiber: 5, sugar: 6, sodium: 600, cholesterol: 0 },
        'Paratha': { calories: 380, protein: 12, carbs: 50, fat: 15, fiber: 4, sugar: 2, sodium: 500, cholesterol: 0 },
        'Upma': { calories: 220, protein: 6, carbs: 35, fat: 5, fiber: 3, sugar: 4, sodium: 300, cholesterol: 0 }
      },
      lunch: {
        'Chicken Caesar Salad': { calories: 450, protein: 35, carbs: 15, fat: 28, fiber: 4, sugar: 6, sodium: 800, cholesterol: 80 },
        'Dal Rice': { calories: 400, protein: 15, carbs: 65, fat: 8, fiber: 8, sugar: 5, sodium: 500, cholesterol: 0 },
        'Rajma Chawal': { calories: 480, protein: 18, carbs: 70, fat: 12, fiber: 12, sugar: 8, sodium: 600, cholesterol: 0 },
        'Chole Bhature': { calories: 650, protein: 20, carbs: 85, fat: 25, fiber: 10, sugar: 12, sodium: 800, cholesterol: 0 },
        'Biryani': { calories: 520, protein: 25, carbs: 60, fat: 18, fiber: 6, sugar: 8, sodium: 700, cholesterol: 60 }
      },
      dinner: {
        'Pasta Carbonara': { calories: 580, protein: 28, carbs: 45, fat: 32, fiber: 3, sugar: 4, sodium: 900, cholesterol: 120 },
        'Dal Makhani': { calories: 420, protein: 16, carbs: 45, fat: 18, fiber: 10, sugar: 8, sodium: 650, cholesterol: 0 },
        'Butter Chicken': { calories: 480, protein: 30, carbs: 25, fat: 28, fiber: 4, sugar: 12, sodium: 800, cholesterol: 90 },
        'Palak Paneer': { calories: 320, protein: 18, carbs: 20, fat: 20, fiber: 6, sugar: 8, sodium: 500, cholesterol: 45 },
        'Fish Curry': { calories: 350, protein: 28, carbs: 15, fat: 20, fiber: 3, sugar: 6, sodium: 600, cholesterol: 80 }
      },
      snack: {
        'Fruit Bowl': { calories: 120, protein: 2, carbs: 30, fat: 0, fiber: 5, sugar: 25, sodium: 5, cholesterol: 0 },
        'Samosa': { calories: 280, protein: 6, carbs: 35, fat: 12, fiber: 3, sugar: 4, sodium: 400, cholesterol: 0 },
        'Pakora': { calories: 200, protein: 8, carbs: 25, fat: 8, fiber: 4, sugar: 3, sodium: 300, cholesterol: 0 },
        'Namkeen': { calories: 150, protein: 4, carbs: 20, fat: 6, fiber: 2, sugar: 2, sodium: 500, cholesterol: 0 },
        'Tea Biscuits': { calories: 80, protein: 2, carbs: 12, fat: 3, fiber: 1, sugar: 4, sodium: 100, cholesterol: 0 }
      }
    };

    return nutritionMap[mealType]?.[recipeTitle] || {
      calories: 200,
      protein: 8,
      carbs: 25,
      fat: 8,
      fiber: 3,
      sugar: 5,
      sodium: 300,
      cholesterol: 20
    };
  };

  useEffect(() => {
    // Calculate daily nutrition from meal plans
    let totalNutrition: NutritionData = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      fiber: 0,
      sugar: 0,
      sodium: 0,
      cholesterol: 0
    };

    const mealBreakdownData: MealNutrition[] = [];

    // Group meals by type
    const mealsByType: { [key: string]: any[] } = {};
    mealPlans.forEach(plan => {
      if (!mealsByType[plan.mealType]) {
        mealsByType[plan.mealType] = [];
      }
      mealsByType[plan.mealType].push(plan);
    });

    // Calculate nutrition for each meal type
    Object.entries(mealsByType).forEach(([mealType, meals]) => {
      let mealNutrition: NutritionData = {
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
        fiber: 0,
        sugar: 0,
        sodium: 0,
        cholesterol: 0
      };

      const recipeNames: string[] = [];

      meals.forEach(meal => {
        const nutrition = getNutritionForMeal(mealType, meal.recipe.title);
        mealNutrition.calories += nutrition.calories;
        mealNutrition.protein += nutrition.protein;
        mealNutrition.carbs += nutrition.carbs;
        mealNutrition.fat += nutrition.fat;
        mealNutrition.fiber += nutrition.fiber;
        mealNutrition.sugar += nutrition.sugar;
        mealNutrition.sodium += nutrition.sodium;
        mealNutrition.cholesterol += nutrition.cholesterol;
        recipeNames.push(meal.recipe.title);
      });

      totalNutrition.calories += mealNutrition.calories;
      totalNutrition.protein += mealNutrition.protein;
      totalNutrition.carbs += mealNutrition.carbs;
      totalNutrition.fat += mealNutrition.fat;
      totalNutrition.fiber += mealNutrition.fiber;
      totalNutrition.sugar += mealNutrition.sugar;
      totalNutrition.sodium += mealNutrition.sodium;
      totalNutrition.cholesterol += mealNutrition.cholesterol;

      mealBreakdownData.push({
        mealType,
        nutrition: mealNutrition,
        recipes: recipeNames
      });
    });

    setDailyNutrition(totalNutrition);
    setMealBreakdown(mealBreakdownData);
  }, [mealPlans]);

  const getProgressPercentage = (current: number, goal: number) => {
    return Math.min((current / goal) * 100, 100);
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-green-500';
    if (percentage >= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const nutritionItems = [
    { key: 'calories', label: 'Calories', icon: Zap, unit: 'kcal', color: 'text-orange-600' },
    { key: 'protein', label: 'Protein', icon: Target, unit: 'g', color: 'text-blue-600' },
    { key: 'carbs', label: 'Carbs', icon: TrendingUp, unit: 'g', color: 'text-green-600' },
    { key: 'fat', label: 'Fat', icon: Droplets, unit: 'g', color: 'text-purple-600' },
    { key: 'fiber', label: 'Fiber', icon: Activity, unit: 'g', color: 'text-indigo-600' },
    { key: 'sugar', label: 'Sugar', icon: Apple, unit: 'g', color: 'text-pink-600' },
    { key: 'sodium', label: 'Sodium', icon: Activity, unit: 'mg', color: 'text-gray-600' },
    { key: 'cholesterol', label: 'Cholesterol', icon: Activity, unit: 'mg', color: 'text-red-600' }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Nutrition Tracker</h2>
        <p className="text-gray-600">Track your daily nutrition intake</p>
      </div>

      {/* Daily Overview */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Daily Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {nutritionItems.slice(0, 4).map((item) => {
            const Icon = item.icon;
            const current = dailyNutrition[item.key as keyof NutritionData];
            const goal = goals[item.key as keyof NutritionData];
            const percentage = getProgressPercentage(current, goal);
            
            return (
              <div key={item.key} className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <Icon className={`w-5 h-5 ${item.color}`} />
                  <span className="text-sm text-gray-600">{item.label}</span>
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">
                  {current.toFixed(0)}{item.unit}
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${getProgressColor(percentage)}`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {current.toFixed(0)} / {goal}{item.unit}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Nutrition */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Detailed Nutrition</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {nutritionItems.slice(4).map((item) => {
            const Icon = item.icon;
            const current = dailyNutrition[item.key as keyof NutritionData];
            const goal = goals[item.key as keyof NutritionData];
            const percentage = getProgressPercentage(current, goal);
            
            return (
              <div key={item.key} className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <Icon className={`w-5 h-5 ${item.color}`} />
                  <span className="text-sm text-gray-600">{item.label}</span>
                </div>
                <div className="text-xl font-bold text-gray-800 mb-1">
                  {current.toFixed(0)}{item.unit}
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${getProgressColor(percentage)}`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {current.toFixed(0)} / {goal}{item.unit}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Meal Breakdown */}
      {mealBreakdown.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Meal Breakdown</h3>
          <div className="space-y-4">
            {mealBreakdown.map((meal, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-gray-800 capitalize">{meal.mealType}</h4>
                  <span className="text-sm text-gray-600">{meal.nutrition.calories} calories</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div>
                    <span className="text-gray-600">Protein:</span>
                    <span className="ml-1 font-medium">{meal.nutrition.protein}g</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Carbs:</span>
                    <span className="ml-1 font-medium">{meal.nutrition.carbs}g</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Fat:</span>
                    <span className="ml-1 font-medium">{meal.nutrition.fat}g</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Fiber:</span>
                    <span className="ml-1 font-medium">{meal.nutrition.fiber}g</span>
                  </div>
                </div>
                <div className="mt-2 text-sm text-gray-600">
                  <span className="font-medium">Recipes:</span> {meal.recipes.join(', ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Goals Setting */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Nutrition Goals</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {nutritionItems.slice(0, 4).map((item) => (
            <div key={item.key} className="space-y-2">
              <label className="text-sm font-medium text-gray-700">{item.label}</label>
              <input
                type="number"
                value={goals[item.key as keyof NutritionData]}
                onChange={(e) => setGoals({
                  ...goals,
                  [item.key]: parseInt(e.target.value) || 0
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder={`Goal ${item.unit}`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NutritionTracker;