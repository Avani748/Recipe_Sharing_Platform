import React, { useState } from 'react';
import { Filter, X, ChevronDown, ChevronUp, Zap, Clock, Users, Star } from 'lucide-react';
import { CalorieFilter } from '../types';

interface RecipeFiltersProps {
  onFiltersChange: (filters: any) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const RecipeFilters: React.FC<RecipeFiltersProps> = ({ onFiltersChange, isOpen, onToggle }) => {
  const [filters, setFilters] = useState({
    calories: { min: 0, max: 2000 },
    prepTime: 0,
    servings: 0,
    difficulty: '',
    cuisine: '',
    mealType: '',
    dietary: '',
    rating: 0
  });

  const calorieRanges: CalorieFilter[] = [
    { min: 0, max: 200, label: 'Under 200 cal' },
    { min: 200, max: 400, label: '200-400 cal' },
    { min: 400, max: 600, label: '400-600 cal' },
    { min: 600, max: 800, label: '600-800 cal' },
    { min: 800, max: 1000, label: '800-1000 cal' },
    { min: 1000, max: 2000, label: '1000+ cal' }
  ];

  const cuisines = [
    'Italian', 'Indian', 'Chinese', 'Japanese', 'Korean', 'Thai', 'Mexican', 'French',
    'Mediterranean', 'American', 'Spanish', 'Greek', 'Turkish', 'Lebanese', 'Moroccan'
  ];

  const mealTypes = [
    'Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert', 'Appetizer', 'Main Course', 'Side Dish'
  ];

  const dietaryOptions = [
    'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Keto', 'Paleo', 'Low-Carb', 'High-Protein'
  ];

  const difficulties = ['Easy', 'Medium', 'Hard'];

  const handleFilterChange = (key: string, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleCalorieRangeSelect = (range: CalorieFilter) => {
    handleFilterChange('calories', range);
  };

  const clearFilters = () => {
    const clearedFilters = {
      calories: { min: 0, max: 2000 },
      prepTime: 0,
      servings: 0,
      difficulty: '',
      cuisine: '',
      mealType: '',
      dietary: '',
      rating: 0
    };
    setFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  return (
    <>
      {/* Filter Toggle Button */}
      <button
        onClick={onToggle}
        className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
      >
        <Filter size={18} />
        <span>Filters</span>
        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>

      {/* Filter Panel */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 z-50 animate-in slide-in-from-top-2 duration-300">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-800">Recipe Filters</h3>
            <button
              onClick={onToggle}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={18} className="text-gray-500" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Calorie Filter */}
            <div>
              <label className="flex items-center text-sm font-semibold text-gray-700 mb-3">
                <Zap size={16} className="mr-2 text-yellow-500" />
                Calories
              </label>
              <div className="grid grid-cols-2 gap-2">
                {calorieRanges.map((range, index) => (
                  <button
                    key={index}
                    onClick={() => handleCalorieRangeSelect(range)}
                    className={`p-2 text-xs rounded-lg border transition-all duration-200 ${
                      filters.calories.min === range.min && filters.calories.max === range.max
                        ? 'bg-indigo-100 border-indigo-300 text-indigo-700'
                        : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Prep Time Filter */}
            <div>
              <label className="flex items-center text-sm font-semibold text-gray-700 mb-3">
                <Clock size={16} className="mr-2 text-blue-500" />
                Prep Time
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[15, 30, 45, 60, 90, 120].map((time) => (
                  <button
                    key={time}
                    onClick={() => handleFilterChange('prepTime', time)}
                    className={`p-2 text-xs rounded-lg border transition-all duration-200 ${
                      filters.prepTime === time
                        ? 'bg-blue-100 border-blue-300 text-blue-700'
                        : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {time} min
                  </button>
                ))}
              </div>
            </div>

            {/* Servings Filter */}
            <div>
              <label className="flex items-center text-sm font-semibold text-gray-700 mb-3">
                <Users size={16} className="mr-2 text-green-500" />
                Servings
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 4, 6, 8, 10].map((serving) => (
                  <button
                    key={serving}
                    onClick={() => handleFilterChange('servings', serving)}
                    className={`p-2 text-xs rounded-lg border transition-all duration-200 ${
                      filters.servings === serving
                        ? 'bg-green-100 border-green-300 text-green-700'
                        : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {serving}
                  </button>
                ))}
              </div>
            </div>

            {/* Cuisine Filter */}
            <div>
              <label className="flex items-center text-sm font-semibold text-gray-700 mb-3">
                <Star size={16} className="mr-2 text-purple-500" />
                Cuisine
              </label>
              <select
                value={filters.cuisine}
                onChange={(e) => handleFilterChange('cuisine', e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">All Cuisines</option>
                {cuisines.map((cuisine) => (
                  <option key={cuisine} value={cuisine}>{cuisine}</option>
                ))}
              </select>
            </div>

            {/* Meal Type Filter */}
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-3 block">Meal Type</label>
              <select
                value={filters.mealType}
                onChange={(e) => handleFilterChange('mealType', e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">All Meal Types</option>
                {mealTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Dietary Filter */}
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-3 block">Dietary</label>
              <select
                value={filters.dietary}
                onChange={(e) => handleFilterChange('dietary', e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">All Dietary</option>
                {dietaryOptions.map((diet) => (
                  <option key={diet} value={diet}>{diet}</option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-3 block">Difficulty</label>
              <div className="flex space-x-2">
                {difficulties.map((difficulty) => (
                  <button
                    key={difficulty}
                    onClick={() => handleFilterChange('difficulty', difficulty)}
                    className={`flex-1 p-2 text-sm rounded-lg border transition-all duration-200 ${
                      filters.difficulty === difficulty
                        ? 'bg-orange-100 border-orange-300 text-orange-700'
                        : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {difficulty}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Clear Filters Button */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <button
              onClick={clearFilters}
              className="w-full py-3 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-xl hover:bg-gray-50 transition-all duration-200"
            >
              Clear All Filters
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default RecipeFilters;

