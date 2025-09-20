import React, { useState, useEffect } from 'react';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { Calendar, Plus, Edit, Trash2, Utensils, Clock, Users } from 'lucide-react';
import { mealPlanApi, recipeApi } from '../services/api';
import { MealPlan, MealPlanRecipe, Recipe } from '../types';
import LoadingSpinner from './LoadingSpinner';

interface MealPlanCalendarProps {
  mealPlanId: number;
  onEdit?: (mealPlan: MealPlan) => void;
}

const MealPlanCalendar: React.FC<MealPlanCalendarProps> = ({ mealPlanId, onEdit }) => {
  const [selectedDay, setSelectedDay] = useState<number>(0);
  const [selectedMealType, setSelectedMealType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('breakfast');
  const [isAddingRecipe, setIsAddingRecipe] = useState(false);
  const [availableRecipes, setAvailableRecipes] = useState<Recipe[]>([]);

  const queryClient = useQueryClient();

  const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const mealTypes = [
    { key: 'breakfast', label: 'Breakfast', icon: '🌅' },
    { key: 'lunch', label: 'Lunch', icon: '☀️' },
    { key: 'dinner', label: 'Dinner', icon: '🌙' },
    { key: 'snack', label: 'Snack', icon: '🍎' }
  ];

  // Get meal plan details
  const { data: mealPlanData, isLoading } = useQuery(
    ['mealPlan', mealPlanId],
    () => mealPlanApi.getMealPlan(mealPlanId),
    {
      enabled: !!mealPlanId
    }
  );

  const mealPlan = mealPlanData?.data;
  const recipes = mealPlan?.recipes || [];

  // Get available recipes for adding
  const { data: recipesData } = useQuery(
    'availableRecipes',
    () => recipeApi.getRecipes({ limit: 100 }),
    {
      enabled: isAddingRecipe
    }
  );

  useEffect(() => {
    if (recipesData?.data?.recipes) {
      setAvailableRecipes(recipesData.data.recipes);
    }
  }, [recipesData]);

  // Add recipe to meal plan mutation
  const addRecipeMutation = useMutation(
    (data: { recipeId: number; servings: number; notes?: string }) => {
      const currentRecipes = recipes.filter(r => !(r.dayOfWeek === selectedDay && r.mealType === selectedMealType));
      const newRecipe: MealPlanRecipe = {
        mealPlanId,
        recipeId: data.recipeId,
        mealType: selectedMealType,
        dayOfWeek: selectedDay,
        servings: data.servings,
        notes: data.notes
      };

      return mealPlanApi.updateMealPlan(mealPlanId, {
        recipes: [...currentRecipes, newRecipe]
      });
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['mealPlan', mealPlanId]);
        setIsAddingRecipe(false);
      }
    }
  );

  // Remove recipe from meal plan mutation
  const removeRecipeMutation = useMutation(
    (recipeId: number) => {
      const updatedRecipes = recipes.filter(r => r.id !== recipeId);
      return mealPlanApi.updateMealPlan(mealPlanId, { recipes: updatedRecipes });
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['mealPlan', mealPlanId]);
      }
    }
  );

  const getRecipesForDayAndMeal = (day: number, mealType: string) => {
    return recipes.filter(r => r.dayOfWeek === day && r.mealType === mealType);
  };

  const handleAddRecipe = (recipeId: number, servings: number, notes?: string) => {
    addRecipeMutation.mutate({ recipeId, servings, notes });
  };

  const handleRemoveRecipe = (recipeId: number) => {
    if (window.confirm('Are you sure you want to remove this recipe from the meal plan?')) {
      removeRecipeMutation.mutate(recipeId);
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!mealPlan) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Meal plan not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Meal Plan Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{mealPlan.name}</h2>
            {mealPlan.description && (
              <p className="text-gray-600 mt-1">{mealPlan.description}</p>
            )}
          </div>
          {onEdit && (
            <button
              onClick={() => onEdit(mealPlan)}
              className="flex items-center space-x-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
            >
              <Edit className="w-4 h-4" />
              <span>Edit Plan</span>
            </button>
          )}
        </div>

        <div className="flex items-center space-x-6 text-sm text-gray-600">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>{new Date(mealPlan.startDate).toLocaleDateString()} - {new Date(mealPlan.endDate).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Utensils className="w-4 h-4" />
            <span>{recipes.length} recipes planned</span>
          </div>
        </div>
      </div>

      {/* Weekly Calendar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Meal Plan</h3>
        
        <div className="grid grid-cols-8 gap-4">
          {/* Header row */}
          <div className="text-sm font-medium text-gray-500 text-center">Day</div>
          {daysOfWeek.map((day, index) => (
            <div key={index} className="text-sm font-medium text-gray-500 text-center">
              {day}
            </div>
          ))}

          {/* Meal type rows */}
          {mealTypes.map((mealType) => (
            <React.Fragment key={mealType.key}>
              <div className="flex items-center space-x-2 text-sm font-medium text-gray-700">
                <span>{mealType.icon}</span>
                <span>{mealType.label}</span>
              </div>
              {daysOfWeek.map((_, dayIndex) => {
                const dayRecipes = getRecipesForDayAndMeal(dayIndex, mealType.key);
                return (
                  <div key={dayIndex} className="min-h-[60px] border border-gray-200 rounded-lg p-2">
                    {dayRecipes.map((recipe) => (
                      <div key={recipe.id} className="bg-primary-50 border border-primary-200 rounded p-2 mb-1">
                        <div className="text-xs font-medium text-primary-800 truncate">
                          {recipe.recipe?.title || 'Recipe'}
                        </div>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs text-primary-600">
                            {recipe.servings} serving{recipe.servings > 1 ? 's' : ''}
                          </span>
                          <button
                            onClick={() => handleRemoveRecipe(recipe.id!)}
                            className="text-red-500 hover:text-red-700"
                            title="Remove recipe"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                    {dayRecipes.length === 0 && (
                      <button
                        onClick={() => {
                          setSelectedDay(dayIndex);
                          setSelectedMealType(mealType.key as any);
                          setIsAddingRecipe(true);
                        }}
                        className="w-full h-full flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded transition-colors"
                        title={`Add ${mealType.label.toLowerCase()}`}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Add Recipe Modal */}
      {isAddingRecipe && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Add Recipe to {daysOfWeek[selectedDay]} {mealTypes.find(m => m.key === selectedMealType)?.label}
              </h3>
              <button
                onClick={() => setIsAddingRecipe(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              {availableRecipes.map((recipe) => (
                <div key={recipe.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start space-x-4">
                    {recipe.image_url && (
                      <img
                        src={recipe.image_url}
                        alt={recipe.title}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    )}
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{recipe.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{recipe.description}</p>
                      <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{recipe.prepTime}m prep</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="w-3 h-3" />
                          <span>{recipe.servings} servings</span>
                        </div>
                        <span className="px-2 py-1 bg-gray-100 rounded">
                          {recipe.difficulty}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleAddRecipe(recipe.id, 1)}
                      className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                    >
                      Add Recipe
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MealPlanCalendar;
