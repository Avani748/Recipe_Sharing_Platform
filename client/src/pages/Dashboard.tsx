import React, { useState } from 'react';
import { Calendar, TrendingUp, ShoppingCart, Apple, ChefHat, Filter, Search, Plus, Clock, CheckCircle, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Recipe } from '../types';
import NutritionTracker from '../components/NutritionTracker';
import ShoppingList from '../components/ShoppingList';
import RecipeDiscovery from '../components/RecipeDiscovery';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('meals');
  const [selectedMealType, setSelectedMealType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack' | null>(null);
  const [showRecipeSelector, setShowRecipeSelector] = useState(false);
  const [mealPlans, setMealPlans] = useState<any[]>([]);

  const mealTypes = [
    { 
      key: 'breakfast', 
      label: 'Breakfast', 
      icon: '🌅', 
      time: '08:00',
      color: 'bg-pink-100 border-pink-200 text-pink-800',
      description: 'Start your day right'
    },
    { 
      key: 'lunch', 
      label: 'Lunch', 
      icon: '☀️', 
      time: '13:00',
      color: 'bg-blue-100 border-blue-200 text-blue-800',
      description: 'Midday fuel'
    },
    { 
      key: 'dinner', 
      label: 'Dinner', 
      icon: '🌙', 
      time: '19:00',
      color: 'bg-purple-100 border-purple-200 text-purple-800',
      description: 'Evening feast'
    },
    { 
      key: 'snack', 
      label: 'Snack', 
      icon: '🍎', 
      time: '15:00',
      color: 'bg-green-100 border-green-200 text-green-800',
      description: 'Quick bites'
    }
  ];

  // Comprehensive Indian and international recipes for meal planner
  const mockRecipes: Recipe[] = [
    // Indian Breakfast
    {
      id: 1,
      title: 'Poha',
      description: 'Flattened rice cooked with onions, spices and peanuts',
      prepTime: 20,
      servings: 2,
      authorId: user?.id || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Rinse poha, sauté onions and spices, add poha, cook gently'
    },
    {
      id: 2,
      title: 'Idli Sambar',
      description: 'Steamed rice cakes served with tangy lentil soup',
      prepTime: 30,
      servings: 4,
      authorId: user?.id || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Steam idlis, prepare sambar with vegetables and spices'
    },
    {
      id: 3,
      title: 'Aloo Paratha',
      description: 'Whole wheat flatbread stuffed with spiced potato filling',
      prepTime: 35,
      servings: 4,
      authorId: user?.id || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Prepare dough, make potato filling, stuff and cook on tawa'
    },
    {
      id: 4,
      title: 'Masala Dosa',
      description: 'Crispy rice crepe filled with spiced potato mixture',
      prepTime: 60,
      servings: 4,
      authorId: user?.id || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Prepare dosa batter, make potato filling, cook dosa, fill and serve'
    },
    {
      id: 5,
      title: 'Upma',
      description: 'Semolina cooked with vegetables and spices',
      prepTime: 25,
      servings: 3,
      authorId: user?.id || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Roast semolina, sauté vegetables, add water and cook'
    },
    // Indian Lunch/Dinner
    {
      id: 6,
      title: 'Butter Chicken',
      description: 'Creamy tomato-based curry with tender chicken pieces',
      prepTime: 45,
      servings: 4,
      authorId: user?.id || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Marinate chicken, prepare tomato gravy, cook chicken in gravy, add cream and butter'
    },
    {
      id: 7,
      title: 'Dal Makhani',
      description: 'Rich and creamy black lentils cooked with butter and cream',
      prepTime: 60,
      servings: 6,
      authorId: user?.id || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Soak lentils overnight, cook with spices, add cream and butter'
    },
    {
      id: 8,
      title: 'Biryani',
      description: 'Fragrant basmati rice cooked with spiced meat and aromatic spices',
      prepTime: 90,
      servings: 6,
      authorId: user?.id || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Marinate meat, prepare rice, layer and cook in dum style'
    },
    {
      id: 9,
      title: 'Palak Paneer',
      description: 'Cottage cheese in creamy spinach gravy with aromatic spices',
      prepTime: 30,
      servings: 4,
      authorId: user?.id || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Blanch spinach, prepare gravy, add paneer cubes, simmer'
    },
    {
      id: 10,
      title: 'Chole Bhature',
      description: 'Spicy chickpea curry served with deep-fried bread',
      prepTime: 40,
      servings: 4,
      authorId: user?.id || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Soak chickpeas, cook with spices, prepare bhature dough, deep fry'
    },
    {
      id: 11,
      title: 'Rajma Chawal',
      description: 'Red kidney beans curry served with steamed rice',
      prepTime: 50,
      servings: 4,
      authorId: user?.id || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Soak rajma, cook with spices, prepare rice, serve together'
    },
    {
      id: 12,
      title: 'Fish Curry',
      description: 'Spicy fish curry with coconut milk and aromatic spices',
      prepTime: 35,
      servings: 4,
      authorId: user?.id || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Marinate fish, prepare curry base, add fish and cook gently'
    },
    // Snacks
    {
      id: 13,
      title: 'Samosa',
      description: 'Crispy fried pastry filled with spiced potato and peas',
      prepTime: 45,
      servings: 6,
      authorId: user?.id || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Prepare pastry dough, make potato filling, wrap and deep fry'
    },
    {
      id: 14,
      title: 'Pakora',
      description: 'Deep-fried fritters made with vegetables and gram flour',
      prepTime: 25,
      servings: 4,
      authorId: user?.id || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Prepare batter, coat vegetables, deep fry until golden'
    },
    {
      id: 15,
      title: 'Namkeen',
      description: 'Mixed savory snacks with nuts and spices',
      prepTime: 15,
      servings: 4,
      authorId: user?.id || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Mix various nuts and snacks, add spices, serve'
    },
    // International
    {
      id: 16,
      title: 'Avocado Toast',
      description: 'Healthy breakfast with avocado and whole grain bread',
      prepTime: 10,
      servings: 1,
      authorId: user?.id || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Toast bread, mash avocado, add salt and pepper'
    },
    {
      id: 17,
      title: 'Chicken Caesar Salad',
      description: 'Classic salad with grilled chicken and caesar dressing',
      prepTime: 20,
      servings: 2,
      authorId: user?.id || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Grill chicken, prepare salad, add dressing'
    },
    {
      id: 18,
      title: 'Pasta Carbonara',
      description: 'Creamy Italian pasta with eggs and cheese',
      prepTime: 25,
      servings: 4,
      authorId: user?.id || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Cook pasta, prepare sauce, combine'
    }
  ];

  const handleMealTypeClick = (mealType: string) => {
    setSelectedMealType(mealType as any);
    setShowRecipeSelector(true);
  };

  const handleRecipeSelect = (recipe: Recipe) => {
    if (selectedMealType) {
      const newMealPlan = {
        id: Date.now().toString(),
        mealType: selectedMealType,
        recipe,
        date: new Date().toISOString().split('T')[0],
        isCompleted: false
      };
      setMealPlans([...mealPlans, newMealPlan]);
      setShowRecipeSelector(false);
      setSelectedMealType(null);
    }
  };

  const removeMealPlan = (mealPlanId: string) => {
    setMealPlans(mealPlans.filter(plan => plan.id !== mealPlanId));
  };

  const toggleMealCompletion = (mealPlanId: string) => {
    setMealPlans(mealPlans.map(plan => 
      plan.id === mealPlanId 
        ? { ...plan, isCompleted: !plan.isCompleted }
        : plan
    ));
  };

  const getMealsForType = (mealType: string) => {
    return mealPlans.filter(plan => plan.mealType === mealType);
  };

  const tabs = [
    { id: 'meals', label: 'Today\'s Meals', icon: Calendar },
    { id: 'nutrition', label: 'Nutrition Tracker', icon: Apple },
    { id: 'shopping', label: 'Shopping Lists', icon: ShoppingCart },
    { id: 'recipes', label: 'Recipe Discovery', icon: ChefHat }
  ];

  const renderMealsTab = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Today's Meal Plan</h2>
        <p className="text-gray-600">Plan your meals for today</p>
      </div>

      {/* Meal Types Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {mealTypes.map((mealType) => {
          const meals = getMealsForType(mealType.key);
          return (
            <div
              key={mealType.key}
              className={`${mealType.color} rounded-xl p-6 border-2 border-dashed hover:border-solid transition-all duration-200 cursor-pointer hover:shadow-lg`}
              onClick={() => handleMealTypeClick(mealType.key)}
            >
              <div className="text-center">
                <div className="text-4xl mb-3">{mealType.icon}</div>
                <h3 className="font-bold text-lg mb-1">{mealType.label}</h3>
                <p className="text-sm opacity-75 mb-2">{mealType.description}</p>
                <div className="flex items-center justify-center text-sm opacity-75">
                  <Clock className="w-4 h-4 mr-1" />
                  {mealType.time}
                </div>
                {meals.length > 0 && (
                  <div className="mt-3 text-sm font-medium">
                    {meals.length} meal{meals.length > 1 ? 's' : ''} planned
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Planned Meals */}
      {mealPlans.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Planned Meals</h3>
          <div className="space-y-3">
            {mealPlans.map((mealPlan) => {
              const mealType = mealTypes.find(m => m.key === mealPlan.mealType);
              return (
                <div
                  key={mealPlan.id}
                  className={`${mealType?.color} rounded-lg p-4 border flex items-center justify-between`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{mealType?.icon}</span>
                    <div>
                      <h4 className="font-semibold">{mealPlan.recipe.title}</h4>
                      <p className="text-sm opacity-75">{mealPlan.recipe.description}</p>
                      <div className="text-xs opacity-75 mt-1">
                        {mealPlan.recipe.prepTime} min • {mealPlan.recipe.servings} servings
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => toggleMealCompletion(mealPlan.id)}
                      className={`p-2 rounded-full transition-colors ${
                        mealPlan.isCompleted 
                          ? 'bg-green-500 text-white' 
                          : 'bg-gray-200 text-gray-600 hover:bg-green-200'
                      }`}
                    >
                      <CheckCircle className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => removeMealPlan(mealPlan.id)}
                      className="p-2 rounded-full bg-red-200 text-red-600 hover:bg-red-300 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'meals':
        return renderMealsTab();
      case 'nutrition':
        return <NutritionTracker mealPlans={mealPlans} />;
      case 'shopping':
        return <ShoppingList mealPlans={mealPlans} />;
      case 'recipes':
        return <RecipeDiscovery onAddToMealPlan={handleRecipeSelect} />;
      default:
        return renderMealsTab();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Culinary Dashboard</h1>
          <p className="text-gray-600">Plan your meals, track nutrition, and discover new recipes</p>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-2 mb-8">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 min-w-[200px] flex items-center justify-center space-x-2 py-3 px-4 rounded-xl transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="animate-in fade-in duration-300">
          {renderActiveTab()}
        </div>

        {/* Recipe Selector Modal */}
        {showRecipeSelector && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  Select Recipe for {mealTypes.find(m => m.key === selectedMealType)?.label}
                </h3>
                <button
                  onClick={() => {
                    setShowRecipeSelector(false);
                    setSelectedMealType(null);
                  }}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-3">
                {mockRecipes.map((recipe) => (
                  <button
                    key={recipe.id}
                    onClick={() => handleRecipeSelect(recipe)}
                    className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                        <ChefHat className="w-6 h-6 text-gray-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{recipe.title}</h4>
                        <p className="text-sm text-gray-600 mb-1">{recipe.description}</p>
                        <div className="text-xs text-gray-500">
                          {recipe.prepTime} min • {recipe.servings} servings
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Recipes Saved</p>
                <p className="text-2xl font-bold text-gray-800">24</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl">
                <ChefHat size={24} className="text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Meals Planned</p>
                <p className="text-2xl font-bold text-gray-800">{mealPlans.length}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl">
                <Calendar size={24} className="text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Shopping Lists</p>
                <p className="text-2xl font-bold text-gray-800">3</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl">
                <ShoppingCart size={24} className="text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Calories Today</p>
                <p className="text-2xl font-bold text-gray-800">1,847</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-orange-100 to-red-100 rounded-xl">
                <TrendingUp size={24} className="text-orange-600" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

