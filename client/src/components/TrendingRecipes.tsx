import React, { useState, useEffect } from 'react';
import { TrendingUp, Instagram, Youtube, Twitter, Heart, Eye, Share2, ChefHat, Clock, Users, Star } from 'lucide-react';

interface TrendingRecipe {
  id: number;
  title: string;
  description: string;
  prepTime: number;
  servings: number;
  cuisine: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  rating: number;
  imageUrl?: string;
  ingredients: string[];
  nutrition?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  socialStats: {
    likes: number;
    shares: number;
    views: number;
    trendingScore: number;
  };
  sourcePlatform: 'instagram' | 'youtube' | 'tiktok' | 'twitter';
  sourceUrl: string;
  author: {
    name: string;
    handle: string;
    avatar?: string;
  };
  tags: string[];
}

interface TrendingRecipesProps {
  onAddToMealPlan?: (recipe: TrendingRecipe, mealType: string) => void;
}

const TrendingRecipes: React.FC<TrendingRecipesProps> = ({ onAddToMealPlan }) => {
  const [trendingRecipes, setTrendingRecipes] = useState<TrendingRecipe[]>([]);
  const [selectedPlatform, setSelectedPlatform] = useState<'all' | 'instagram' | 'youtube' | 'tiktok' | 'twitter'>('all');
  const [sortBy, setSortBy] = useState<'trending' | 'likes' | 'shares' | 'views'>('trending');

  // Mock trending recipes data
  useEffect(() => {
    const mockTrendingRecipes: TrendingRecipe[] = [
      {
        id: 1,
        title: 'Viral Feta Pasta',
        description: 'The internet-famous baked feta pasta that took social media by storm',
        prepTime: 30,
        servings: 4,
        cuisine: 'Mediterranean',
        category: 'Main Course',
        difficulty: 'Easy',
        rating: 4.8,
        ingredients: ['Feta Cheese', 'Cherry Tomatoes', 'Pasta', 'Olive Oil', 'Garlic', 'Basil'],
        nutrition: { calories: 450, protein: 18, carbs: 55, fat: 18 },
        socialStats: {
          likes: 125000,
          shares: 15000,
          views: 2500000,
          trendingScore: 95
        },
        sourcePlatform: 'tiktok',
        sourceUrl: 'https://tiktok.com/@recipe/viral-feta-pasta',
        author: {
          name: 'Sarah Cooks',
          handle: '@sarahcooks',
          avatar: 'https://via.placeholder.com/40'
        },
        tags: ['viral', 'easy', 'vegetarian', 'mediterranean']
      },
      {
        id: 2,
        title: 'Cloud Bread',
        description: 'Fluffy, cloud-like bread that became a sensation on Instagram',
        prepTime: 45,
        servings: 6,
        cuisine: 'International',
        category: 'Bread',
        difficulty: 'Medium',
        rating: 4.6,
        ingredients: ['Eggs', 'Cream Cheese', 'Sugar', 'Vanilla', 'Salt'],
        nutrition: { calories: 120, protein: 8, carbs: 3, fat: 9 },
        socialStats: {
          likes: 89000,
          shares: 12000,
          views: 1800000,
          trendingScore: 88
        },
        sourcePlatform: 'instagram',
        sourceUrl: 'https://instagram.com/p/cloudbread',
        author: {
          name: 'Baking Queen',
          handle: '@bakingqueen',
          avatar: 'https://via.placeholder.com/40'
        },
        tags: ['keto', 'low-carb', 'gluten-free', 'viral']
      },
      {
        id: 3,
        title: 'Dalgona Coffee',
        description: 'Whipped coffee that became a global trend during lockdown',
        prepTime: 10,
        servings: 1,
        cuisine: 'Korean',
        category: 'Beverage',
        difficulty: 'Easy',
        rating: 4.7,
        ingredients: ['Instant Coffee', 'Sugar', 'Hot Water', 'Milk', 'Ice'],
        nutrition: { calories: 80, protein: 4, carbs: 12, fat: 2 },
        socialStats: {
          likes: 200000,
          shares: 25000,
          views: 5000000,
          trendingScore: 92
        },
        sourcePlatform: 'youtube',
        sourceUrl: 'https://youtube.com/watch?v=dalgona-coffee',
        author: {
          name: 'Coffee Lover',
          handle: '@coffeelover',
          avatar: 'https://via.placeholder.com/40'
        },
        tags: ['coffee', 'whipped', 'trending', 'easy']
      },
      {
        id: 4,
        title: 'Sourdough Starter',
        description: 'The artisanal bread that everyone started making at home',
        prepTime: 120,
        servings: 8,
        cuisine: 'American',
        category: 'Bread',
        difficulty: 'Hard',
        rating: 4.9,
        ingredients: ['Flour', 'Water', 'Salt', 'Sourdough Starter'],
        nutrition: { calories: 200, protein: 6, carbs: 40, fat: 1 },
        socialStats: {
          likes: 150000,
          shares: 18000,
          views: 3200000,
          trendingScore: 90
        },
        sourcePlatform: 'instagram',
        sourceUrl: 'https://instagram.com/p/sourdough',
        author: {
          name: 'Bread Master',
          handle: '@breadmaster',
          avatar: 'https://via.placeholder.com/40'
        },
        tags: ['sourdough', 'artisanal', 'fermented', 'homemade']
      },
      {
        id: 5,
        title: 'Pancake Cereal',
        description: 'Mini pancakes served like cereal - the breakfast trend everyone tried',
        prepTime: 20,
        servings: 2,
        cuisine: 'American',
        category: 'Breakfast',
        difficulty: 'Easy',
        rating: 4.4,
        ingredients: ['Pancake Mix', 'Milk', 'Eggs', 'Butter', 'Maple Syrup'],
        nutrition: { calories: 300, protein: 10, carbs: 45, fat: 8 },
        socialStats: {
          likes: 75000,
          shares: 8000,
          views: 1200000,
          trendingScore: 85
        },
        sourcePlatform: 'tiktok',
        sourceUrl: 'https://tiktok.com/@breakfast/pancake-cereal',
        author: {
          name: 'Breakfast Queen',
          handle: '@breakfastqueen',
          avatar: 'https://via.placeholder.com/40'
        },
        tags: ['breakfast', 'cute', 'mini', 'trending']
      },
      {
        id: 6,
        title: 'Whipped Dalgona Matcha',
        description: 'The green tea version of the viral whipped coffee',
        prepTime: 15,
        servings: 1,
        cuisine: 'Japanese',
        category: 'Beverage',
        difficulty: 'Easy',
        rating: 4.5,
        ingredients: ['Matcha Powder', 'Sugar', 'Hot Water', 'Milk', 'Ice'],
        nutrition: { calories: 60, protein: 3, carbs: 10, fat: 1 },
        socialStats: {
          likes: 95000,
          shares: 11000,
          views: 1500000,
          trendingScore: 87
        },
        sourcePlatform: 'youtube',
        sourceUrl: 'https://youtube.com/watch?v=dalgona-matcha',
        author: {
          name: 'Matcha Master',
          handle: '@matchamaster',
          avatar: 'https://via.placeholder.com/40'
        },
        tags: ['matcha', 'whipped', 'green-tea', 'trending']
      }
    ];

    setTrendingRecipes(mockTrendingRecipes);
  }, []);

  const platforms = [
    { value: 'all', label: 'All Platforms', icon: TrendingUp },
    { value: 'instagram', label: 'Instagram', icon: Instagram },
    { value: 'youtube', label: 'YouTube', icon: Youtube },
    { value: 'tiktok', label: 'TikTok', icon: TrendingUp },
    { value: 'twitter', label: 'Twitter', icon: Twitter }
  ];

  const sortOptions = [
    { value: 'trending', label: 'Trending Score' },
    { value: 'likes', label: 'Most Liked' },
    { value: 'shares', label: 'Most Shared' },
    { value: 'views', label: 'Most Viewed' }
  ];

  const filteredRecipes = trendingRecipes
    .filter(recipe => selectedPlatform === 'all' || recipe.sourcePlatform === selectedPlatform)
    .sort((a, b) => {
      switch (sortBy) {
        case 'trending':
          return b.socialStats.trendingScore - a.socialStats.trendingScore;
        case 'likes':
          return b.socialStats.likes - a.socialStats.likes;
        case 'shares':
          return b.socialStats.shares - a.socialStats.shares;
        case 'views':
          return b.socialStats.views - a.socialStats.views;
        default:
          return 0;
      }
    });

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'instagram':
        return <Instagram className="w-4 h-4" />;
      case 'youtube':
        return <Youtube className="w-4 h-4" />;
      case 'tiktok':
        return <TrendingUp className="w-4 h-4" />;
      case 'twitter':
        return <Twitter className="w-4 h-4" />;
      default:
        return <TrendingUp className="w-4 h-4" />;
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'instagram':
        return 'text-pink-600 bg-pink-100';
      case 'youtube':
        return 'text-red-600 bg-red-100';
      case 'tiktok':
        return 'text-black bg-gray-100';
      case 'twitter':
        return 'text-blue-600 bg-blue-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Trending Recipes</h2>
        <p className="text-gray-600">Discover what's viral on social media</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Platform Filter */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Platform</label>
            <div className="flex flex-wrap gap-2">
              {platforms.map(platform => (
                <button
                  key={platform.value}
                  onClick={() => setSelectedPlatform(platform.value as any)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                    selectedPlatform === platform.value
                      ? 'bg-indigo-100 text-indigo-700 border border-indigo-300'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <platform.icon className="w-4 h-4" />
                  <span>{platform.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sort Filter */}
          <div className="lg:w-48">
            <label className="block text-sm font-medium text-gray-700 mb-2">Sort by</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Trending Recipes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecipes.map((recipe) => (
          <div
            key={recipe.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105"
            onClick={() => window.open(`/recipe/${recipe.id}`, '_blank')}
          >
            {/* Recipe Image Placeholder */}
            <div className="h-48 bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center relative">
              <ChefHat className="w-16 h-16 text-orange-400" />
              
              {/* Trending Badge */}
              <div className="absolute top-3 left-3">
                <span className="px-2 py-1 text-xs bg-red-500 text-white rounded-full font-medium">
                  #{recipe.socialStats.trendingScore} Trending
                </span>
              </div>

              {/* Platform Badge */}
              <div className="absolute top-3 right-3">
                <span className={`px-2 py-1 text-xs rounded-full ${getPlatformColor(recipe.sourcePlatform)}`}>
                  {getPlatformIcon(recipe.sourcePlatform)}
                </span>
              </div>
            </div>

            <div className="p-6">
              {/* Recipe Header */}
              <div className="mb-3">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">{recipe.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-2">{recipe.description}</p>
              </div>

              {/* Author */}
              <div className="flex items-center space-x-2 mb-3">
                {recipe.author.avatar ? (
                  <img
                    src={recipe.author.avatar}
                    alt={recipe.author.name}
                    className="w-6 h-6 rounded-full"
                  />
                ) : (
                  <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium text-gray-600">
                      {recipe.author.name.charAt(0)}
                    </span>
                  </div>
                )}
                <span className="text-sm text-gray-600">{recipe.author.handle}</span>
              </div>

              {/* Recipe Meta */}
              <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{recipe.prepTime} min</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4" />
                  <span>{recipe.servings} servings</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span>{recipe.rating}</span>
                </div>
              </div>

              {/* Social Stats */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Heart className="w-4 h-4 text-red-500" />
                    <span>{formatNumber(recipe.socialStats.likes)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Share2 className="w-4 h-4 text-blue-500" />
                    <span>{formatNumber(recipe.socialStats.shares)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4 text-green-500" />
                    <span>{formatNumber(recipe.socialStats.views)}</span>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {recipe.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(`/recipe/${recipe.id}`, '_blank');
                  }}
                  className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  View Recipe
                </button>
                {onAddToMealPlan && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToMealPlan(recipe, 'lunch');
                    }}
                    className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors"
                  >
                    Add to Plan
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredRecipes.length === 0 && (
        <div className="text-center py-12">
          <TrendingUp className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">No trending recipes found</h3>
          <p className="text-gray-500">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
};

export default TrendingRecipes;
