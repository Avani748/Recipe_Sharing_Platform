import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { Filter, Grid, List, Plus, TrendingUp, Video, MessageCircle } from 'lucide-react';
import { recipeApi } from '../services/api';
import { Recipe, RecipeFilters } from '../types';
import RecipeCard from '../components/RecipeCard';
import LoadingSpinner from '../components/LoadingSpinner';
import TrendingRecipes from '../components/TrendingRecipes';
import VideoRecipeImport from '../components/VideoRecipeImport';
import Messaging from '../components/Messaging';

const Home: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState<RecipeFilters>({
    page: 1,
    limit: 12,
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    cuisine: searchParams.get('cuisine') || '',
    difficulty: searchParams.get('difficulty') || '',
    sortBy: searchParams.get('sortBy') || 'created_at',
  });
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeTab, setActiveTab] = useState<'trending' | 'all'>('trending');
  const [showVideoImport, setShowVideoImport] = useState(false);
  const [showMessaging, setShowMessaging] = useState(false);

  // Update filters when search params change
  useEffect(() => {
    setFilters(prev => ({
      ...prev,
      search: searchParams.get('search') || '',
      category: searchParams.get('category') || '',
      cuisine: searchParams.get('cuisine') || '',
      difficulty: searchParams.get('difficulty') || '',
      sortBy: searchParams.get('sortBy') || 'created_at',
      page: 1,
    }));
  }, [searchParams]);

  const { data, isLoading, error } = useQuery(
    ['recipes', filters],
    () => recipeApi.getRecipes(filters),
    {
      keepPreviousData: true,
    }
  );

  const handleFilterChange = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const handlePageChange = (page: number) => {
    setFilters(prev => ({ ...prev, page }));
  };

  const handleImportRecipe = (recipe: any) => {
    // Handle recipe import from video
    console.log('Importing recipe:', recipe);
    // You can add logic to save the recipe to the database here
  };

  const handleAddToMealPlan = (recipe: any, mealType: string) => {
    // Handle adding recipe to meal plan
    console.log('Adding to meal plan:', recipe, mealType);
  };

  const categories = [
    'Appetizers', 'Main Course', 'Desserts', 'Beverages', 
    'Salads', 'Soups', 'Breads', 'Breakfast', 'Lunch', 'Dinner'
  ];

  const cuisines = [
    'Italian', 'Mexican', 'Chinese', 'Indian', 'Japanese', 'Thai', 
    'French', 'Mediterranean', 'Korean', 'Vietnamese', 'Greek', 'Spanish',
    'American', 'British', 'German', 'Middle Eastern', 'African', 'Caribbean'
  ];

  const featuredCuisines = [
    { name: 'French', emoji: '🥐', color: 'bg-pink-200 hover:bg-pink-300' },
    { name: 'Mediterranean', emoji: '🫒', color: 'bg-blue-200 hover:bg-blue-300' },
    { name: 'Korean', emoji: '🍜', color: 'bg-orange-200 hover:bg-orange-300' },
    { name: 'Vietnamese', emoji: '🍲', color: 'bg-green-200 hover:bg-green-300' },
    { name: 'Greek', emoji: '🧀', color: 'bg-yellow-200 hover:bg-yellow-300' },
    { name: 'Spanish', emoji: '🥘', color: 'bg-red-200 hover:bg-red-300' },
    { name: 'Lebanese', emoji: '🥙', color: 'bg-purple-200 hover:bg-purple-300' },
    { name: 'Peruvian', emoji: '🦐', color: 'bg-cyan-200 hover:bg-cyan-300' }
  ];

  const curatedRecipes = [
    {
      id: 101,
      title: "Coq au Vin",
      description: "Classic French chicken braised in red wine with mushrooms and pearl onions",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop",
      prepTime: "45 min",
      difficulty: "Medium",
      cuisine: "French",
      rating: 4.8,
      author: "Chef Marie",
      tags: ["French", "Wine", "Comfort Food"]
    },
    {
      id: 102,
      title: "Bibimbap",
      description: "Korean mixed rice bowl with vegetables, meat, and gochujang sauce",
      image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=300&fit=crop",
      prepTime: "30 min",
      difficulty: "Easy",
      cuisine: "Korean",
      rating: 4.6,
      author: "Kim's Kitchen",
      tags: ["Korean", "Healthy", "Rice Bowl"]
    },
    {
      id: 103,
      title: "Moussaka",
      description: "Greek layered eggplant casserole with spiced meat and béchamel sauce",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
      prepTime: "60 min",
      difficulty: "Hard",
      cuisine: "Greek",
      rating: 4.7,
      author: "Athena's Table",
      tags: ["Greek", "Vegetarian", "Casserole"]
    },
    {
      id: 104,
      title: "Pho Bo",
      description: "Vietnamese beef noodle soup with aromatic herbs and spices",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop",
      prepTime: "90 min",
      difficulty: "Medium",
      cuisine: "Vietnamese",
      rating: 4.9,
      author: "Saigon Spice",
      tags: ["Vietnamese", "Soup", "Noodles"]
    },
    {
      id: 105,
      title: "Paella Valenciana",
      description: "Spanish saffron rice with seafood, chicken, and vegetables",
      image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&h=300&fit=crop",
      prepTime: "50 min",
      difficulty: "Medium",
      cuisine: "Spanish",
      rating: 4.5,
      author: "Barcelona Bites",
      tags: ["Spanish", "Seafood", "Rice"]
    },
    {
      id: 106,
      title: "Hummus & Falafel",
      description: "Lebanese chickpea dishes with tahini and fresh herbs",
      image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&h=300&fit=crop",
      prepTime: "40 min",
      difficulty: "Easy",
      cuisine: "Lebanese",
      rating: 4.4,
      author: "Beirut Kitchen",
      tags: ["Lebanese", "Vegetarian", "Mediterranean"]
    }
  ];

  const difficulties = ['Easy', 'Medium', 'Hard'];

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Something went wrong</h2>
          <p className="text-gray-600">Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 text-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Discover Amazing Recipes
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-600">
              Share your culinary creations and explore recipes from food enthusiasts worldwide
            </p>
            <Link
              to="/create-recipe"
              className="inline-flex items-center px-6 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition-colors shadow-lg"
            >
              Share Your Recipe
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button
            onClick={() => setShowVideoImport(true)}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-200 to-pink-200 text-purple-700 rounded-lg hover:from-purple-300 hover:to-pink-300 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <Video className="w-5 h-5" />
            <span>Import from Video</span>
          </button>
          <button
            onClick={() => setShowMessaging(true)}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-200 to-cyan-200 text-blue-700 rounded-lg hover:from-blue-300 hover:to-cyan-300 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Chat with Users</span>
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-xl p-1 shadow-sm border border-gray-200">
            <div className="flex space-x-1">
              <button
                onClick={() => setActiveTab('trending')}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === 'trending'
                    ? 'bg-pink-200 text-pink-700 shadow-lg'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-pink-50'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4" />
                  <span>Trending</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('all')}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === 'all'
                    ? 'bg-blue-200 text-blue-700 shadow-lg'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-blue-50'
                }`}
              >
                All Recipes
              </button>
            </div>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'trending' && (
          <TrendingRecipes onAddToMealPlan={handleAddToMealPlan} />
        )}

        {activeTab === 'all' && (
          <>
            {/* Featured Cuisines */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Explore World Cuisines
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {featuredCuisines.map((cuisine) => (
                  <button
                    key={cuisine.name}
                    onClick={() => handleFilterChange('cuisine', cuisine.name)}
                    className={`group relative overflow-hidden rounded-xl p-6 text-gray-700 transition-all duration-300 hover:scale-105 hover:shadow-lg ${cuisine.color}`}
                  >
                    <div className="text-center">
                      <div className="text-3xl mb-2">{cuisine.emoji}</div>
                      <h3 className="font-semibold text-sm">{cuisine.name}</h3>
                    </div>
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
                  </button>
                ))}
              </div>
            </div>

            {/* Curated Recipes Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Chef's Special Selection
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {curatedRecipes.map((recipe) => (
                  <div 
                    key={recipe.id} 
                    className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105"
                    onClick={() => window.open(`/recipe/${recipe.id}`, '_blank')}
                  >
                    <div className="relative">
                      <img
                        src={recipe.image}
                        alt={recipe.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 text-xs font-medium text-gray-700">
                        {recipe.cuisine}
                      </div>
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 text-xs font-medium text-gray-700">
                        ⭐ {recipe.rating}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{recipe.title}</h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{recipe.description}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                        <span>{recipe.prepTime}</span>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          recipe.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                          recipe.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {recipe.difficulty}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">by {recipe.author}</span>
                        <button 
                          onClick={() => window.open(`/recipe/${recipe.id}`, '_blank')}
                          className="bg-pink-100 hover:bg-pink-200 text-pink-700 px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-200"
                        >
                          View Recipe
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Filter Recipes</h2>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setViewMode('grid')}
                    title="Grid view"
                    className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-primary-100 text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    <Grid className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    title="List view"
                    className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-primary-100 text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={filters.category || ''}
                    onChange={(e) => handleFilterChange('category', e.target.value)}
                    className="w-full input-field"
                    title="Select category"
                  >
                    <option value="">All Categories</option>
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Cuisine Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cuisine
                  </label>
                  <select
                    value={filters.cuisine || ''}
                    onChange={(e) => handleFilterChange('cuisine', e.target.value)}
                    className="w-full input-field"
                    title="Select cuisine"
                  >
                    <option value="">All Cuisines</option>
                    {cuisines.map(cuisine => (
                      <option key={cuisine} value={cuisine}>
                        {cuisine}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Difficulty Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Difficulty
                  </label>
                  <select
                    value={filters.difficulty || ''}
                    onChange={(e) => handleFilterChange('difficulty', e.target.value)}
                    className="w-full input-field"
                    title="Select difficulty"
                  >
                    <option value="">All Levels</option>
                    {difficulties.map(difficulty => (
                      <option key={difficulty} value={difficulty}>
                        {difficulty}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Sort Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sort By
                  </label>
                  <select
                    value={filters.sortBy || 'created_at'}
                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                    className="w-full input-field"
                    title="Select sort order"
                  >
                    <option value="created_at">Newest First</option>
                    <option value="rating">Highest Rated</option>
                    <option value="title">Alphabetical</option>
                    <option value="prep_time">Quickest First</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="mb-8">
              {data?.data.pagination.total && (
                <div className="flex items-center justify-between mb-6">
                  <p className="text-gray-600">
                    Showing {((data.data.pagination.page - 1) * data.data.pagination.limit) + 1} to{' '}
                    {Math.min(data.data.pagination.page * data.data.pagination.limit, data.data.pagination.total)} of{' '}
                    {data.data.pagination.total} recipes
                  </p>
                </div>
              )}

              {isLoading ? (
                <LoadingSpinner />
              ) : data?.data.recipes.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                    <Filter className="w-12 h-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No recipes found</h3>
                  <p className="text-gray-600 mb-6">
                    Try adjusting your search criteria or browse all recipes.
                  </p>
                  <Link
                    to="/"
                    className="btn-primary"
                  >
                    Browse All Recipes
                  </Link>
                </div>
              ) : (
                <>
                  {/* Recipe Grid/List */}
                  <div className={
                    viewMode === 'grid' 
                      ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                      : 'space-y-6'
                  }>
                    {data?.data.recipes.map((recipe: Recipe) => (
                      <RecipeCard
                        key={recipe.id}
                        recipe={recipe}
                        viewMode={viewMode}
                      />
                    ))}
                  </div>

                  {/* Pagination */}
                  {data?.data?.pagination?.totalPages && data.data.pagination.totalPages > 1 && (
                    <div className="flex justify-center mt-8">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handlePageChange((data.data.pagination.page || 1) - 1)}
                          disabled={!data.data.pagination.hasPrev}
                          className="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                        >
                          Previous
                        </button>
                        
                        {Array.from({ length: data.data.pagination.totalPages }, (_, i) => i + 1).map(page => (
                          <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`px-3 py-2 border rounded-lg ${
                              page === (data.data.pagination.page || 1)
                                ? 'bg-primary-500 text-white border-primary-500'
                                : 'border-gray-300 hover:bg-gray-50'
                            }`}
                          >
                            {page}
                          </button>
                        ))}
                        
                        <button
                          onClick={() => handlePageChange((data.data.pagination.page || 1) + 1)}
                          disabled={!data.data.pagination.hasNext}
                          className="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </>
        )}
      </div>

      {/* Video Import Modal */}
      {showVideoImport && (
        <VideoRecipeImport
          onClose={() => setShowVideoImport(false)}
          onImportRecipe={handleImportRecipe}
        />
      )}

      {/* Messaging Modal */}
      {showMessaging && (
        <Messaging
          onClose={() => setShowMessaging(false)}
        />
      )}
    </div>
  );
};

export default Home;