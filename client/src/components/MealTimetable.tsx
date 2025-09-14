import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Plus, Edit3, Trash2, CheckCircle, Circle, Utensils, Target } from 'lucide-react';
import { MealPlan, Recipe } from '../types';

interface MealTimetableProps {
  userId: number;
}

const MealTimetable: React.FC<MealTimetableProps> = ({ userId }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [mealPlans, setMealPlans] = useState<MealPlan[]>([]);
  const [isAddingMeal, setIsAddingMeal] = useState(false);
  const [selectedMealType, setSelectedMealType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('breakfast');
  const [showRecipeSelector, setShowRecipeSelector] = useState(false);

  const mealTypes = [
    { key: 'breakfast', label: 'Breakfast', icon: '🌅', time: '08:00' },
    { key: 'lunch', label: 'Lunch', icon: '☀️', time: '13:00' },
    { key: 'dinner', label: 'Dinner', icon: '🌙', time: '19:00' },
    { key: 'snack', label: 'Snack', icon: '🍎', time: '15:00' }
  ];

  const getCurrentMealPlan = () => {
    const dateStr = selectedDate.toISOString().split('T')[0];
    return mealPlans.find(plan => plan.date === dateStr);
  };

  const addMealToPlan = (recipe: Recipe) => {
    const dateStr = selectedDate.toISOString().split('T')[0];
    const existingPlan = getCurrentMealPlan();
    
    if (existingPlan) {
      const updatedPlan = {
        ...existingPlan,
        meals: {
          ...existingPlan.meals,
          [selectedMealType]: recipe
        },
        totalCalories: calculateTotalCalories({
          ...existingPlan.meals,
          [selectedMealType]: recipe
        })
      };
      setMealPlans(mealPlans.map(plan => 
        plan.date === dateStr ? updatedPlan : plan
      ));
    } else {
      const newPlan: MealPlan = {
        id: Date.now().toString(),
        date: dateStr,
        meals: {
          [selectedMealType]: recipe
        },
        totalCalories: recipe.nutrition?.calories || 0,
        userId
      };
      setMealPlans([...mealPlans, newPlan]);
    }
    
    setIsAddingMeal(false);
    setShowRecipeSelector(false);
  };

  const removeMealFromPlan = (mealType: string) => {
    const dateStr = selectedDate.toISOString().split('T')[0];
    const existingPlan = getCurrentMealPlan();
    
    if (existingPlan) {
      const updatedMeals = { ...existingPlan.meals };
      delete updatedMeals[mealType as keyof typeof updatedMeals];
      
      const updatedPlan = {
        ...existingPlan,
        meals: updatedMeals,
        totalCalories: calculateTotalCalories(updatedMeals)
      };
      
      setMealPlans(mealPlans.map(plan => 
        plan.date === dateStr ? updatedPlan : plan
      ));
    }
  };

  const calculateTotalCalories = (meals: any) => {
    return Object.values(meals).reduce((total: number, meal: any) => {
      return total + (meal?.nutrition?.calories || 0);
    }, 0);
  };

  const getWeekDates = () => {
    const dates = [];
    const startOfWeek = new Date(selectedDate);
    startOfWeek.setDate(selectedDate.getDate() - selectedDate.getDay());
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const currentMealPlan = getCurrentMealPlan();

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-xl">
            <Calendar size={24} className="text-indigo-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Meal Timetable</h2>
            <p className="text-sm text-gray-600">Plan your meals for the week</p>
          </div>
        </div>
        <button
          onClick={() => setIsAddingMeal(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-200"
        >
          <Plus size={18} />
          <span>Add Meal</span>
        </button>
      </div>

      {/* Week Navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setSelectedDate(new Date(selectedDate.getTime() - 7 * 24 * 60 * 60 * 1000))}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          ←
        </button>
        <h3 className="text-lg font-semibold text-gray-800">
          {selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </h3>
        <button
          onClick={() => setSelectedDate(new Date(selectedDate.getTime() + 7 * 24 * 60 * 60 * 1000))}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          →
        </button>
      </div>

      {/* Week View */}
      <div className="grid grid-cols-7 gap-2 mb-6">
        {getWeekDates().map((date, index) => (
          <button
            key={index}
            onClick={() => setSelectedDate(date)}
            className={`p-3 text-center rounded-xl transition-all duration-200 ${
              date.toDateString() === selectedDate.toDateString()
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
            }`}
          >
            <div className="text-xs font-medium">
              {date.toLocaleDateString('en-US', { weekday: 'short' })}
            </div>
            <div className="text-lg font-bold">
              {date.getDate()}
            </div>
          </button>
        ))}
      </div>

      {/* Daily Meal Plan */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-lg font-semibold text-gray-800">
            {selectedDate.toLocaleDateString('en-US', { 
              weekday: 'long', 
              month: 'long', 
              day: 'numeric' 
            })}
          </h4>
          {currentMealPlan && (
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Target size={16} />
              <span>{currentMealPlan.totalCalories} calories</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mealTypes.map((mealType) => {
            const meal = currentMealPlan?.meals[mealType.key as keyof typeof currentMealPlan.meals];
            return (
              <div
                key={mealType.key}
                className="p-4 border border-gray-200 rounded-xl hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{mealType.icon}</span>
                    <div>
                      <h5 className="font-semibold text-gray-800">{mealType.label}</h5>
                      <p className="text-sm text-gray-500 flex items-center">
                        <Clock size={12} className="mr-1" />
                        {mealType.time}
                      </p>
                    </div>
                  </div>
                  {meal && (
                    <button
                      onClick={() => removeMealFromPlan(mealType.key)}
                      className="p-1 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} className="text-red-500" />
                    </button>
                  )}
                </div>

                {meal ? (
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded-lg">
                    <h6 className="font-medium text-gray-800 mb-1">{meal.title}</h6>
                    <p className="text-sm text-gray-600 mb-2">{meal.description}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{meal.prepTime} min prep</span>
                      <span>{meal.nutrition?.calories || 0} cal</span>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setSelectedMealType(mealType.key as any);
                      setShowRecipeSelector(true);
                    }}
                    className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-indigo-400 hover:bg-indigo-50 transition-all duration-200 text-gray-500 hover:text-indigo-600"
                  >
                    <Plus size={20} className="mx-auto mb-2" />
                    <span className="text-sm">Add {mealType.label}</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Recipe Selector Modal */}
      {showRecipeSelector && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Select Recipe for {mealTypes.find(m => m.key === selectedMealType)?.label}</h3>
              <button
                onClick={() => setShowRecipeSelector(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>
            {/* Recipe list would go here - for now showing placeholder */}
            <div className="text-center py-8 text-gray-500">
              Recipe selector will be implemented here
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MealTimetable;

