import React, { useState, useEffect } from 'react';
import { Search, Filter, Clock, Users, Star, Heart, ChefHat, Globe, Flame } from 'lucide-react';

interface Recipe {
  id: number;
  title: string;
  description: string;
  prepTime: number;
  servings: number;
  authorId: number;
  createdAt: string;
  updatedAt: string;
  instructions: string;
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
  isCompleted?: boolean;
  completedAt?: string;
}

interface RecipeDiscoveryProps {
  onAddToMealPlan?: (recipe: Recipe, mealType: string) => void;
}

const RecipeDiscovery: React.FC<RecipeDiscoveryProps> = ({ onAddToMealPlan }) => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [completedRecipes, setCompletedRecipes] = useState<Set<number>>(new Set());

  // Comprehensive recipes collection with multiple cuisines
  const allRecipes: Recipe[] = [
    // Indian Recipes
    {
      id: 1,
      title: 'Butter Chicken',
      description: 'Creamy tomato-based curry with tender chicken pieces',
      prepTime: 45,
      servings: 4,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Marinate chicken, prepare tomato gravy, cook chicken in gravy, add cream and butter',
      cuisine: 'Indian',
      category: 'Main Course',
      difficulty: 'Medium',
      rating: 4.8,
      ingredients: ['Chicken', 'Tomatoes', 'Onions', 'Ginger', 'Garlic', 'Cumin', 'Turmeric', 'Cream', 'Butter'],
      nutrition: { calories: 480, protein: 30, carbs: 25, fat: 28 }
    },
    {
      id: 2,
      title: 'Dal Makhani',
      description: 'Rich and creamy black lentils cooked with butter and cream',
      prepTime: 60,
      servings: 6,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Soak lentils overnight, cook with spices, add cream and butter',
      cuisine: 'Indian',
      category: 'Main Course',
      difficulty: 'Easy',
      rating: 4.6,
      ingredients: ['Black Lentils', 'Kidney Beans', 'Tomatoes', 'Onions', 'Ginger', 'Garlic', 'Cumin', 'Cream', 'Butter'],
      nutrition: { calories: 420, protein: 16, carbs: 45, fat: 18 }
    },
    {
      id: 3,
      title: 'Biryani',
      description: 'Fragrant basmati rice cooked with spiced meat and aromatic spices',
      prepTime: 90,
      servings: 6,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Marinate meat, prepare rice, layer and cook in dum style',
      cuisine: 'Indian',
      category: 'Main Course',
      difficulty: 'Hard',
      rating: 4.9,
      ingredients: ['Basmati Rice', 'Chicken', 'Onions', 'Yogurt', 'Ginger', 'Garlic', 'Saffron', 'Cardamom', 'Cinnamon'],
      nutrition: { calories: 520, protein: 25, carbs: 60, fat: 18 }
    },
    {
      id: 4,
      title: 'Palak Paneer',
      description: 'Cottage cheese in creamy spinach gravy with aromatic spices',
      prepTime: 30,
      servings: 4,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Blanch spinach, prepare gravy, add paneer cubes, simmer',
      cuisine: 'Indian',
      category: 'Main Course',
      difficulty: 'Easy',
      rating: 4.5,
      ingredients: ['Paneer', 'Spinach', 'Onions', 'Tomatoes', 'Ginger', 'Garlic', 'Cumin', 'Turmeric'],
      nutrition: { calories: 320, protein: 18, carbs: 20, fat: 20 }
    },
    {
      id: 5,
      title: 'Chole Bhature',
      description: 'Spicy chickpea curry served with deep-fried bread',
      prepTime: 40,
      servings: 4,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Soak chickpeas, cook with spices, prepare bhature dough, deep fry',
      cuisine: 'Indian',
      category: 'Main Course',
      difficulty: 'Medium',
      rating: 4.7,
      ingredients: ['Chickpeas', 'Flour', 'Onions', 'Tomatoes', 'Ginger', 'Garlic', 'Cumin', 'Coriander'],
      nutrition: { calories: 650, protein: 20, carbs: 85, fat: 25 }
    },
    {
      id: 6,
      title: 'Rajma Chawal',
      description: 'Red kidney beans curry served with steamed rice',
      prepTime: 50,
      servings: 4,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Soak rajma, cook with spices, prepare rice, serve together',
      cuisine: 'Indian',
      category: 'Main Course',
      difficulty: 'Easy',
      rating: 4.4,
      ingredients: ['Red Kidney Beans', 'Rice', 'Onions', 'Tomatoes', 'Ginger', 'Garlic', 'Cumin', 'Turmeric'],
      nutrition: { calories: 480, protein: 18, carbs: 70, fat: 12 }
    },
    {
      id: 7,
      title: 'Masala Dosa',
      description: 'Crispy rice crepe filled with spiced potato mixture',
      prepTime: 60,
      servings: 4,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Prepare dosa batter, make potato filling, cook dosa, fill and serve',
      cuisine: 'Indian',
      category: 'Breakfast',
      difficulty: 'Hard',
      rating: 4.8,
      ingredients: ['Rice', 'Urad Dal', 'Potatoes', 'Onions', 'Ginger', 'Green Chilies', 'Cumin', 'Mustard Seeds'],
      nutrition: { calories: 350, protein: 12, carbs: 55, fat: 8 }
    },
    {
      id: 8,
      title: 'Poha',
      description: 'Flattened rice cooked with onions, spices and peanuts',
      prepTime: 20,
      servings: 2,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Rinse poha, sauté onions and spices, add poha, cook gently',
      cuisine: 'Indian',
      category: 'Breakfast',
      difficulty: 'Easy',
      rating: 4.3,
      ingredients: ['Poha', 'Onions', 'Green Chilies', 'Peanuts', 'Turmeric', 'Cumin', 'Mustard Seeds'],
      nutrition: { calories: 280, protein: 8, carbs: 45, fat: 6 }
    },
    {
      id: 9,
      title: 'Idli Sambar',
      description: 'Steamed rice cakes served with tangy lentil soup',
      prepTime: 30,
      servings: 4,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Steam idlis, prepare sambar with vegetables and spices',
      cuisine: 'Indian',
      category: 'Breakfast',
      difficulty: 'Medium',
      rating: 4.6,
      ingredients: ['Idli Batter', 'Toor Dal', 'Vegetables', 'Tamarind', 'Sambar Powder', 'Coconut'],
      nutrition: { calories: 250, protein: 10, carbs: 40, fat: 4 }
    },
    {
      id: 10,
      title: 'Aloo Paratha',
      description: 'Whole wheat flatbread stuffed with spiced potato filling',
      prepTime: 35,
      servings: 4,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Prepare dough, make potato filling, stuff and cook on tawa',
      cuisine: 'Indian',
      category: 'Breakfast',
      difficulty: 'Medium',
      rating: 4.5,
      ingredients: ['Wheat Flour', 'Potatoes', 'Onions', 'Green Chilies', 'Cumin', 'Coriander', 'Ghee'],
      nutrition: { calories: 380, protein: 12, carbs: 50, fat: 15 }
    },
    {
      id: 11,
      title: 'Samosa',
      description: 'Crispy fried pastry filled with spiced potato and peas',
      prepTime: 45,
      servings: 6,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Prepare pastry dough, make potato filling, wrap and deep fry',
      cuisine: 'Indian',
      category: 'Snack',
      difficulty: 'Medium',
      rating: 4.7,
      ingredients: ['Flour', 'Potatoes', 'Peas', 'Onions', 'Ginger', 'Cumin', 'Coriander', 'Oil'],
      nutrition: { calories: 280, protein: 6, carbs: 35, fat: 12 }
    },
    {
      id: 12,
      title: 'Pakora',
      description: 'Deep-fried fritters made with vegetables and gram flour',
      prepTime: 25,
      servings: 4,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Prepare batter, coat vegetables, deep fry until golden',
      cuisine: 'Indian',
      category: 'Snack',
      difficulty: 'Easy',
      rating: 4.4,
      ingredients: ['Gram Flour', 'Onions', 'Potatoes', 'Spinach', 'Green Chilies', 'Cumin', 'Oil'],
      nutrition: { calories: 200, protein: 8, carbs: 25, fat: 8 }
    },
    {
      id: 13,
      title: 'Gulab Jamun',
      description: 'Soft milk dumplings soaked in rose-flavored sugar syrup',
      prepTime: 40,
      servings: 8,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Prepare dough, shape into balls, deep fry, soak in syrup',
      cuisine: 'Indian',
      category: 'Dessert',
      difficulty: 'Medium',
      rating: 4.8,
      ingredients: ['Milk Powder', 'Flour', 'Ghee', 'Sugar', 'Rose Water', 'Cardamom'],
      nutrition: { calories: 320, protein: 6, carbs: 45, fat: 12 }
    },
    {
      id: 14,
      title: 'Rasgulla',
      description: 'Soft cottage cheese balls in light sugar syrup',
      prepTime: 50,
      servings: 8,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Prepare chenna, shape into balls, cook in sugar syrup',
      cuisine: 'Indian',
      category: 'Dessert',
      difficulty: 'Hard',
      rating: 4.6,
      ingredients: ['Milk', 'Lemon Juice', 'Sugar', 'Cardamom', 'Rose Water'],
      nutrition: { calories: 180, protein: 8, carbs: 35, fat: 2 }
    },
    {
      id: 15,
      title: 'Lassi',
      description: 'Refreshing yogurt drink flavored with fruits or spices',
      prepTime: 10,
      servings: 2,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Blend yogurt with water, add flavoring, serve chilled',
      cuisine: 'Indian',
      category: 'Beverage',
      difficulty: 'Easy',
      rating: 4.2,
      ingredients: ['Yogurt', 'Water', 'Sugar', 'Cardamom', 'Rose Water'],
      nutrition: { calories: 120, protein: 6, carbs: 20, fat: 2 }
    },
    // Italian Recipes
    {
      id: 16,
      title: 'Spaghetti Carbonara',
      description: 'Classic Italian pasta with eggs, cheese, and pancetta',
      prepTime: 25,
      servings: 4,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Cook pasta, prepare egg mixture, combine with hot pasta and pancetta',
      cuisine: 'Italian',
      category: 'Main Course',
      difficulty: 'Medium',
      rating: 4.7,
      ingredients: ['Spaghetti', 'Eggs', 'Parmesan', 'Pancetta', 'Black Pepper', 'Garlic'],
      nutrition: { calories: 520, protein: 22, carbs: 45, fat: 28 }
    },
    {
      id: 17,
      title: 'Margherita Pizza',
      description: 'Traditional Italian pizza with tomato, mozzarella, and basil',
      prepTime: 30,
      servings: 4,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Prepare dough, add toppings, bake in hot oven',
      cuisine: 'Italian',
      category: 'Main Course',
      difficulty: 'Medium',
      rating: 4.6,
      ingredients: ['Pizza Dough', 'Tomato Sauce', 'Mozzarella', 'Basil', 'Olive Oil'],
      nutrition: { calories: 380, protein: 18, carbs: 45, fat: 15 }
    },
    {
      id: 18,
      title: 'Tiramisu',
      description: 'Classic Italian dessert with coffee-soaked ladyfingers',
      prepTime: 60,
      servings: 8,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Prepare coffee mixture, make mascarpone cream, layer and chill',
      cuisine: 'Italian',
      category: 'Dessert',
      difficulty: 'Hard',
      rating: 4.9,
      ingredients: ['Ladyfingers', 'Mascarpone', 'Coffee', 'Eggs', 'Sugar', 'Cocoa'],
      nutrition: { calories: 420, protein: 8, carbs: 35, fat: 28 }
    },
    // Chinese Recipes
    {
      id: 19,
      title: 'Kung Pao Chicken',
      description: 'Spicy stir-fried chicken with peanuts and vegetables',
      prepTime: 20,
      servings: 4,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Marinate chicken, stir-fry with vegetables, add sauce and peanuts',
      cuisine: 'Chinese',
      category: 'Main Course',
      difficulty: 'Medium',
      rating: 4.5,
      ingredients: ['Chicken', 'Bell Peppers', 'Peanuts', 'Soy Sauce', 'Sesame Oil', 'Chili'],
      nutrition: { calories: 320, protein: 28, carbs: 15, fat: 18 }
    },
    {
      id: 20,
      title: 'Fried Rice',
      description: 'Classic Chinese fried rice with vegetables and eggs',
      prepTime: 15,
      servings: 4,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Cook rice, scramble eggs, stir-fry with vegetables and rice',
      cuisine: 'Chinese',
      category: 'Main Course',
      difficulty: 'Easy',
      rating: 4.3,
      ingredients: ['Rice', 'Eggs', 'Peas', 'Carrots', 'Soy Sauce', 'Green Onions'],
      nutrition: { calories: 280, protein: 12, carbs: 45, fat: 6 }
    },
    // Mexican Recipes
    {
      id: 21,
      title: 'Chicken Tacos',
      description: 'Spiced chicken in soft tortillas with fresh toppings',
      prepTime: 25,
      servings: 6,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Season chicken, cook, warm tortillas, assemble with toppings',
      cuisine: 'Mexican',
      category: 'Main Course',
      difficulty: 'Easy',
      rating: 4.4,
      ingredients: ['Chicken', 'Tortillas', 'Lettuce', 'Tomatoes', 'Cheese', 'Sour Cream'],
      nutrition: { calories: 350, protein: 25, carbs: 30, fat: 15 }
    },
    {
      id: 22,
      title: 'Guacamole',
      description: 'Fresh avocado dip with lime and cilantro',
      prepTime: 10,
      servings: 4,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Mash avocados, add lime juice, onions, tomatoes, and cilantro',
      cuisine: 'Mexican',
      category: 'Snack',
      difficulty: 'Easy',
      rating: 4.6,
      ingredients: ['Avocados', 'Lime', 'Onions', 'Tomatoes', 'Cilantro', 'Salt'],
      nutrition: { calories: 180, protein: 3, carbs: 12, fat: 16 }
    },
    // Thai Recipes
    {
      id: 23,
      title: 'Pad Thai',
      description: 'Stir-fried rice noodles with shrimp and tamarind sauce',
      prepTime: 30,
      servings: 4,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Soak noodles, stir-fry with shrimp, add sauce and vegetables',
      cuisine: 'Thai',
      category: 'Main Course',
      difficulty: 'Medium',
      rating: 4.7,
      ingredients: ['Rice Noodles', 'Shrimp', 'Bean Sprouts', 'Tamarind', 'Fish Sauce', 'Peanuts'],
      nutrition: { calories: 450, protein: 20, carbs: 60, fat: 12 }
    },
    {
      id: 24,
      title: 'Tom Yum Soup',
      description: 'Spicy and sour Thai soup with shrimp and mushrooms',
      prepTime: 20,
      servings: 4,
      authorId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      instructions: 'Boil broth, add aromatics, add shrimp and mushrooms, season',
      cuisine: 'Thai',
      category: 'Main Course',
      difficulty: 'Easy',
      rating: 4.5,
      ingredients: ['Shrimp', 'Mushrooms', 'Lemongrass', 'Lime Leaves', 'Chili', 'Fish Sauce'],
      nutrition: { calories: 120, protein: 15, carbs: 8, fat: 3 }
    }
  ];

  useEffect(() => {
    setRecipes(allRecipes);
    setFilteredRecipes(allRecipes);
  }, []);

  useEffect(() => {
    let filtered = recipes;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(recipe =>
        recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.ingredients.some(ingredient =>
          ingredient.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    // Cuisine filter
    if (selectedCuisine !== 'all') {
      filtered = filtered.filter(recipe => recipe.cuisine === selectedCuisine);
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(recipe => recipe.category === selectedCategory);
    }

    // Difficulty filter
    if (selectedDifficulty !== 'all') {
      filtered = filtered.filter(recipe => recipe.difficulty === selectedDifficulty);
    }

    // Sort
    switch (sortBy) {
      case 'newest':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'oldest':
        filtered.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'prepTime':
        filtered.sort((a, b) => a.prepTime - b.prepTime);
        break;
      case 'calories':
        filtered.sort((a, b) => (a.nutrition?.calories || 0) - (b.nutrition?.calories || 0));
        break;
    }

    setFilteredRecipes(filtered);
  }, [recipes, searchTerm, selectedCuisine, selectedCategory, selectedDifficulty, sortBy]);

  const cuisines = ['all', 'Indian', 'Italian', 'Chinese', 'Mexican', 'Thai'];
  const categories = ['all', 'Main Course', 'Breakfast', 'Snack', 'Dessert', 'Beverage'];
  const difficulties = ['all', 'Easy', 'Medium', 'Hard'];
  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'prepTime', label: 'Quickest' },
    { value: 'calories', label: 'Lowest Calories' }
  ];

  const toggleRecipeCompletion = (recipeId: number) => {
    setCompletedRecipes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(recipeId)) {
        newSet.delete(recipeId);
      } else {
        newSet.add(recipeId);
      }
      return newSet;
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Recipe Discovery</h2>
        <p className="text-gray-600">Explore amazing Indian and international recipes</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search recipes, ingredients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Filter className="w-5 h-5" />
            <span>Filters</span>
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <select
                value={selectedCuisine}
                onChange={(e) => setSelectedCuisine(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                {cuisines.map(cuisine => (
                  <option key={cuisine} value={cuisine}>
                    {cuisine === 'all' ? 'All Cuisines' : cuisine}
                  </option>
                ))}
              </select>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>

              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                {difficulties.map(difficulty => (
                  <option key={difficulty} value={difficulty}>
                    {difficulty === 'all' ? 'All Levels' : difficulty}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600">
          Showing {filteredRecipes.length} of {recipes.length} recipes
        </p>
      </div>

      {/* Recipe Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecipes.map((recipe) => (
          <div
            key={recipe.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* Recipe Image Placeholder */}
            <div className="h-48 bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center">
              <ChefHat className="w-16 h-16 text-orange-400" />
            </div>

            <div className="p-6">
              {/* Recipe Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="text-lg font-semibold text-gray-800">{recipe.title}</h3>
                    {completedRecipes.has(recipe.id) && (
                      <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                        ✓ Completed
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">{recipe.description}</p>
                </div>
                <button className="ml-2 p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Heart className="w-5 h-5 text-gray-400 hover:text-red-500" />
                </button>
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

              {/* Cuisine and Difficulty */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{recipe.cuisine}</span>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  recipe.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                  recipe.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {recipe.difficulty}
                </span>
              </div>

              {/* Nutrition Info */}
              {recipe.nutrition && (
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center space-x-1">
                    <Flame className="w-4 h-4 text-orange-500" />
                    <span>{recipe.nutrition.calories} cal</span>
                  </div>
                  <span>{recipe.nutrition.protein}g protein</span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <button className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                  View Recipe
                </button>
                {onAddToMealPlan && (
                  <button
                    onClick={() => {
                      // You can implement a meal type selector here
                      onAddToMealPlan(recipe, 'lunch');
                    }}
                    className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors"
                  >
                    Add to Plan
                  </button>
                )}
                <button
                  onClick={() => toggleRecipeCompletion(recipe.id)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    completedRecipes.has(recipe.id)
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'border border-green-600 text-green-600 hover:bg-green-50'
                  }`}
                >
                  {completedRecipes.has(recipe.id) ? '✓ Completed' : 'Mark Complete'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredRecipes.length === 0 && (
        <div className="text-center py-12">
          <ChefHat className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">No recipes found</h3>
          <p className="text-gray-500">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
};

export default RecipeDiscovery;
