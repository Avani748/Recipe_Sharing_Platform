import React, { useState, useEffect } from 'react';
import { Calendar, Plus, Clock, ShoppingCart, Bell, CheckCircle, X, ChefHat } from 'lucide-react';
import { Recipe } from '../types';

interface MealPlan {
  id: string;
  date: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  recipeId: number;
  recipe?: Recipe;
  isCompleted?: boolean;
}

interface MealPlannerProps {
  userId: number;
}

const MealPlanner: React.FC<MealPlannerProps> = ({ userId }) => {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [mealPlans, setMealPlans] = useState<MealPlan[]>([]);
  const [showRecipeSelector, setShowRecipeSelector] = useState<{ date: string; mealType: string } | null>(null);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [upcomingNotifications, setUpcomingNotifications] = useState<MealPlan[]>([]);

  // Pastel color scheme for different meal types
  const mealColors = {
    breakfast: 'bg-pink-100 border-pink-200 text-pink-800',
    lunch: 'bg-blue-100 border-blue-200 text-blue-800',
    dinner: 'bg-purple-100 border-purple-200 text-purple-800',
    snack: 'bg-green-100 border-green-200 text-green-800'
  };

  const mealIcons = {
    breakfast: '🌅',
    lunch: '☀️',
    dinner: '🌙',
    snack: '🍎'
  };

  // Generate week dates
  const getWeekDates = (startDate: Date) => {
    const dates = [];
    const start = new Date(startDate);
    start.setDate(start.getDate() - start.getDay()); // Start from Sunday
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const weekDates = getWeekDates(currentWeek);

  // Load meal plans for the current week
  useEffect(() => {
    loadMealPlans();
    loadRecipes();
    checkUpcomingMeals();
  }, [currentWeek]);

  const loadMealPlans = async () => {
    try {
      // Mock data for now - replace with actual API call
      const mockMealPlans: MealPlan[] = [
        {
          id: '1',
          date: weekDates[0].toISOString().split('T')[0],
          mealType: 'breakfast',
          recipeId: 1,
          recipe: {
            id: 1,
            title: 'Avocado Toast',
            prepTime: 10,
            servings: 1,
            authorId: userId,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            instructions: 'Toast bread, add avocado'
          }
        }
      ];
      setMealPlans(mockMealPlans);
    } catch (error) {
      console.error('Error loading meal plans:', error);
    }
  };

  const loadRecipes = async () => {
    try {
      // Mock data for now - replace with actual API call
      const mockRecipes: Recipe[] = [
        {
          id: 1,
          title: 'Avocado Toast',
          prepTime: 10,
          servings: 1,
          authorId: userId,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          instructions: 'Toast bread, add avocado'
        },
        {
          id: 2,
          title: 'Chicken Salad',
          prepTime: 20,
          servings: 2,
          authorId: userId,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          instructions: 'Mix chicken with vegetables'
        }
      ];
      setRecipes(mockRecipes);
    } catch (error) {
      console.error('Error loading recipes:', error);
    }
  };

  const checkUpcomingMeals = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    
    const upcoming = mealPlans.filter(plan => 
      plan.date === tomorrowStr && !plan.isCompleted
    );
    setUpcomingNotifications(upcoming);
  };

  const addMealPlan = async (date: string, mealType: string, recipeId: number) => {
    try {
      const newMealPlan: MealPlan = {
        id: Date.now().toString(),
        date,
        mealType: mealType as any,
        recipeId,
        recipe: recipes.find(r => r.id === recipeId),
        isCompleted: false
      };
      
      setMealPlans(prev => [...prev, newMealPlan]);
      setShowRecipeSelector(null);
    } catch (error) {
      console.error('Error adding meal plan:', error);
    }
  };

  const removeMealPlan = (mealPlanId: string) => {
    setMealPlans(prev => prev.filter(plan => plan.id !== mealPlanId));
  };

  const toggleMealCompletion = (mealPlanId: string) => {
    setMealPlans(prev => prev.map(plan => 
      plan.id === mealPlanId 
        ? { ...plan, isCompleted: !plan.isCompleted }
        : plan
    ));
  };

  const generateGroceryList = () => {
    const upcomingMeals = mealPlans.filter(plan => 
      new Date(plan.date) >= new Date() && !plan.isCompleted
    );
    
    // Mock grocery list generation
    const groceryItems = [
      'Avocado',
      'Whole grain bread',
      'Chicken breast',
      'Mixed greens',
      'Cherry tomatoes'
    ];
    
    alert(`Grocery List Generated!\n\nItems needed:\n${groceryItems.join('\n')}`);
  };

  const navigateWeek = (direction: 'prev' | 'next') => {
    const newWeek = new Date(currentWeek);
    newWeek.setDate(currentWeek.getDate() + (direction === 'next' ? 7 : -7));
    setCurrentWeek(newWeek);
  };

  const getMealsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return mealPlans.filter(plan => plan.date === dateStr);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-white rounded-xl shadow-sm">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Meal Planner</h1>
                <p className="text-gray-600">Plan your weekly meals with ease</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={generateGroceryList}
                className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Grocery List</span>
              </button>
            </div>
          </div>

          {/* Week Navigation */}
          <div className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm">
            <button
              onClick={() => navigateWeek('prev')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              ← Previous Week
            </button>
            
            <h2 className="text-xl font-semibold text-gray-900">
              {weekDates[0].toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h2>
            
            <button
              onClick={() => navigateWeek('next')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Next Week →
            </button>
          </div>
        </div>

        {/* Upcoming Notifications */}
        {upcomingNotifications.length > 0 && (
          <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Bell className="w-5 h-5 text-yellow-600" />
              <h3 className="font-semibold text-yellow-800">Tomorrow's Meals</h3>
            </div>
            <p className="text-yellow-700 text-sm mb-2">
              You have {upcomingNotifications.length} meal(s) planned for tomorrow. Make sure you have the ingredients!
            </p>
            <div className="flex flex-wrap gap-2">
              {upcomingNotifications.map(meal => (
                <span
                  key={meal.id}
                  className={`px-3 py-1 rounded-full text-sm ${mealColors[meal.mealType]}`}
                >
                  {mealIcons[meal.mealType]} {meal.recipe?.title}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Weekly Calendar */}
        <div className="grid grid-cols-7 gap-4 mb-8">
          {weekDates.map((date, index) => {
            const meals = getMealsForDate(date);
            const isToday = date.toDateString() === new Date().toDateString();
            
            return (
              <div
                key={index}
                className={`bg-white rounded-xl p-4 shadow-sm border-2 ${
                  isToday ? 'border-purple-300 bg-purple-50' : 'border-gray-200'
                }`}
              >
                <div className="text-center mb-4">
                  <h3 className="font-semibold text-gray-900">{formatDate(date)}</h3>
                  {isToday && (
                    <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
                      Today
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  {['breakfast', 'lunch', 'dinner', 'snack'].map(mealType => {
                    const meal = meals.find(m => m.mealType === mealType);
                    
                    return (
                      <div
                        key={mealType}
                        className={`min-h-[60px] rounded-lg border-2 border-dashed flex items-center justify-center transition-colors ${
                          meal 
                            ? `${mealColors[mealType]} border-solid cursor-pointer hover:opacity-80`
                            : 'border-gray-300 hover:border-gray-400 cursor-pointer'
                        }`}
                        onClick={() => setShowRecipeSelector({ 
                          date: date.toISOString().split('T')[0], 
                          mealType 
                        })}
                      >
                        {meal ? (
                          <div className="text-center p-2 w-full">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-lg">{mealIcons[mealType]}</span>
                              <div className="flex items-center space-x-1">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleMealCompletion(meal.id);
                                  }}
                                  className={`p-1 rounded-full transition-colors ${
                                    meal.isCompleted 
                                      ? 'bg-green-500 text-white' 
                                      : 'bg-gray-200 text-gray-600 hover:bg-green-200'
                                  }`}
                                >
                                  <CheckCircle className="w-3 h-3" />
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    removeMealPlan(meal.id);
                                  }}
                                  className="p-1 rounded-full bg-red-200 text-red-600 hover:bg-red-300 transition-colors"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                            <p className="text-xs font-medium truncate">{meal.recipe?.title}</p>
                            {meal.isCompleted && (
                              <div className="text-xs text-green-600 font-medium">✓ Done</div>
                            )}
                          </div>
                        ) : (
                          <div className="text-center text-gray-400">
                            <Plus className="w-4 h-4 mx-auto mb-1" />
                            <span className="text-xs capitalize">{mealType}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Recipe Selector Modal */}
        {showRecipeSelector && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4 max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Select Recipe for {showRecipeSelector.mealType}
                </h3>
                <button
                  onClick={() => setShowRecipeSelector(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-2">
                {recipes.map(recipe => (
                  <button
                    key={recipe.id}
                    onClick={() => addMealPlan(
                      showRecipeSelector.date, 
                      showRecipeSelector.mealType, 
                      recipe.id
                    )}
                    className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                        <ChefHat className="w-5 h-5 text-gray-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{recipe.title}</h4>
                        <p className="text-sm text-gray-600">
                          {recipe.prepTime} min • {recipe.servings} servings
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MealPlanner;