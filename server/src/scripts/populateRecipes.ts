import { dbUtils } from '../database/init';

const sampleRecipes = [
  // Italian Cuisine
  {
    title: "Classic Spaghetti Carbonara",
    description: "A traditional Italian pasta dish with eggs, cheese, pancetta, and black pepper",
    instructions: "1. Cook spaghetti according to package directions\n2. Cook pancetta in a large skillet until crispy\n3. Whisk eggs and cheese together\n4. Toss hot pasta with pancetta, then with egg mixture\n5. Season with black pepper and serve immediately",
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    difficulty: "Medium",
    cuisine: "Italian",
    categoryId: 1,
    authorId: 1,
    ingredients: [
      { name: "Spaghetti", amount: "400", unit: "g" },
      { name: "Pancetta", amount: "150", unit: "g" },
      { name: "Eggs", amount: "4", unit: "large" },
      { name: "Parmesan cheese", amount: "100", unit: "g" },
      { name: "Black pepper", amount: "1", unit: "tsp" }
    ],
    nutrition: {
      calories: 520,
      protein: 28,
      carbohydrates: 45,
      fat: 24,
      fiber: 2,
      sugar: 3,
      sodium: 800,
      cholesterol: 180
    }
  },
  {
    title: "Margherita Pizza",
    description: "Simple and delicious pizza with tomato sauce, mozzarella, and fresh basil",
    instructions: "1. Preheat oven to 500°F\n2. Roll out pizza dough\n3. Spread tomato sauce\n4. Add mozzarella slices\n5. Bake for 10-12 minutes\n6. Top with fresh basil",
    prepTime: 30,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Italian",
    categoryId: 1,
    authorId: 1,
    ingredients: [
      { name: "Pizza dough", amount: "1", unit: "ball" },
      { name: "Tomato sauce", amount: "1/2", unit: "cup" },
      { name: "Fresh mozzarella", amount: "200", unit: "g" },
      { name: "Fresh basil", amount: "1/4", unit: "cup" },
      { name: "Olive oil", amount: "2", unit: "tbsp" }
    ],
    nutrition: {
      calories: 320,
      protein: 15,
      carbohydrates: 35,
      fat: 12,
      fiber: 2,
      sugar: 4,
      sodium: 600,
      cholesterol: 35
    }
  },

  // Mexican Cuisine
  {
    title: "Authentic Chicken Tacos",
    description: "Traditional Mexican tacos with seasoned chicken, onions, and cilantro",
    instructions: "1. Season chicken with cumin, chili powder, and salt\n2. Cook chicken until done\n3. Warm tortillas\n4. Fill with chicken, onions, and cilantro\n5. Serve with lime wedges",
    prepTime: 15,
    cookTime: 20,
    servings: 6,
    difficulty: "Easy",
    cuisine: "Mexican",
    categoryId: 1,
    authorId: 1,
    ingredients: [
      { name: "Chicken breast", amount: "500", unit: "g" },
      { name: "Corn tortillas", amount: "12", unit: "small" },
      { name: "White onion", amount: "1", unit: "medium" },
      { name: "Fresh cilantro", amount: "1/2", unit: "cup" },
      { name: "Lime", amount: "2", unit: "pieces" },
      { name: "Cumin", amount: "1", unit: "tsp" },
      { name: "Chili powder", amount: "1", unit: "tsp" }
    ],
    nutrition: {
      calories: 280,
      protein: 25,
      carbohydrates: 25,
      fat: 8,
      fiber: 3,
      sugar: 2,
      sodium: 400,
      cholesterol: 65
    }
  },
  {
    title: "Chicken Enchiladas",
    description: "Rolled tortillas filled with chicken and covered in enchilada sauce",
    instructions: "1. Cook and shred chicken\n2. Mix chicken with cheese\n3. Roll in tortillas\n4. Place in baking dish\n5. Cover with sauce and cheese\n6. Bake for 25 minutes",
    prepTime: 20,
    cookTime: 30,
    servings: 6,
    difficulty: "Medium",
    cuisine: "Mexican",
    categoryId: 1,
    authorId: 1,
    ingredients: [
      { name: "Chicken breast", amount: "600", unit: "g" },
      { name: "Flour tortillas", amount: "8", unit: "large" },
      { name: "Enchilada sauce", amount: "2", unit: "cups" },
      { name: "Cheddar cheese", amount: "200", unit: "g" },
      { name: "Sour cream", amount: "1/2", unit: "cup" }
    ],
    nutrition: {
      calories: 420,
      protein: 28,
      carbohydrates: 35,
      fat: 18,
      fiber: 2,
      sugar: 5,
      sodium: 900,
      cholesterol: 75
    }
  },

  // Chinese Cuisine
  {
    title: "Kung Pao Chicken",
    description: "Spicy stir-fried chicken with peanuts, vegetables, and chili peppers",
    instructions: "1. Marinate chicken in soy sauce and cornstarch\n2. Stir-fry chicken until cooked\n3. Add vegetables and peanuts\n4. Add sauce and cook until thickened\n5. Serve over rice",
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    difficulty: "Medium",
    cuisine: "Chinese",
    categoryId: 1,
    authorId: 1,
    ingredients: [
      { name: "Chicken breast", amount: "500", unit: "g" },
      { name: "Bell peppers", amount: "2", unit: "medium" },
      { name: "Peanuts", amount: "1/2", unit: "cup" },
      { name: "Dried chili peppers", amount: "6", unit: "pieces" },
      { name: "Soy sauce", amount: "3", unit: "tbsp" },
      { name: "Rice vinegar", amount: "2", unit: "tbsp" },
      { name: "Sesame oil", amount: "1", unit: "tbsp" }
    ],
    nutrition: {
      calories: 380,
      protein: 32,
      carbohydrates: 15,
      fat: 22,
      fiber: 4,
      sugar: 8,
      sodium: 1200,
      cholesterol: 70
    }
  },
  {
    title: "Vegetable Fried Rice",
    description: "Classic Chinese fried rice with mixed vegetables and eggs",
    instructions: "1. Cook rice and let cool\n2. Scramble eggs and set aside\n3. Stir-fry vegetables\n4. Add rice and eggs\n5. Season with soy sauce\n6. Cook until heated through",
    prepTime: 15,
    cookTime: 10,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Chinese",
    categoryId: 1,
    authorId: 1,
    ingredients: [
      { name: "Cooked rice", amount: "3", unit: "cups" },
      { name: "Mixed vegetables", amount: "2", unit: "cups" },
      { name: "Eggs", amount: "3", unit: "large" },
      { name: "Soy sauce", amount: "3", unit: "tbsp" },
      { name: "Vegetable oil", amount: "2", unit: "tbsp" },
      { name: "Green onions", amount: "3", unit: "stalks" }
    ],
    nutrition: {
      calories: 280,
      protein: 12,
      carbohydrates: 45,
      fat: 6,
      fiber: 3,
      sugar: 4,
      sodium: 800,
      cholesterol: 140
    }
  },

  // Indian Cuisine
  {
    title: "Chicken Tikka Masala",
    description: "Creamy tomato-based curry with tender chicken pieces",
    instructions: "1. Marinate chicken in yogurt and spices\n2. Grill or bake chicken\n3. Make tomato-based sauce\n4. Add cream and spices\n5. Simmer chicken in sauce\n6. Serve with rice or naan",
    prepTime: 30,
    cookTime: 45,
    servings: 6,
    difficulty: "Hard",
    cuisine: "Indian",
    categoryId: 1,
    authorId: 1,
    ingredients: [
      { name: "Chicken breast", amount: "800", unit: "g" },
      { name: "Plain yogurt", amount: "1", unit: "cup" },
      { name: "Tomato sauce", amount: "400", unit: "ml" },
      { name: "Heavy cream", amount: "1/2", unit: "cup" },
      { name: "Garam masala", amount: "2", unit: "tsp" },
      { name: "Ginger", amount: "1", unit: "tbsp" },
      { name: "Garlic", amount: "4", unit: "cloves" }
    ],
    nutrition: {
      calories: 450,
      protein: 35,
      carbohydrates: 12,
      fat: 28,
      fiber: 2,
      sugar: 8,
      sodium: 600,
      cholesterol: 120
    }
  },
  {
    title: "Vegetable Biryani",
    description: "Fragrant basmati rice with mixed vegetables and aromatic spices",
    instructions: "1. Soak basmati rice for 30 minutes\n2. Cook vegetables with spices\n3. Layer rice and vegetables\n4. Add saffron and fried onions\n5. Cook on low heat for 20 minutes\n6. Let rest before serving",
    prepTime: 45,
    cookTime: 30,
    servings: 6,
    difficulty: "Hard",
    cuisine: "Indian",
    categoryId: 1,
    authorId: 1,
    ingredients: [
      { name: "Basmati rice", amount: "2", unit: "cups" },
      { name: "Mixed vegetables", amount: "3", unit: "cups" },
      { name: "Onions", amount: "2", unit: "large" },
      { name: "Saffron", amount: "1", unit: "pinch" },
      { name: "Cardamom", amount: "6", unit: "pods" },
      { name: "Cinnamon", amount: "2", unit: "sticks" },
      { name: "Bay leaves", amount: "3", unit: "pieces" }
    ],
    nutrition: {
      calories: 320,
      protein: 8,
      carbohydrates: 65,
      fat: 4,
      fiber: 6,
      sugar: 8,
      sodium: 400,
      cholesterol: 0
    }
  },

  // Japanese Cuisine
  {
    title: "Chicken Teriyaki",
    description: "Grilled chicken glazed with sweet and savory teriyaki sauce",
    instructions: "1. Marinate chicken in teriyaki sauce\n2. Grill chicken until cooked\n3. Brush with additional sauce\n4. Serve with rice and vegetables\n5. Garnish with sesame seeds",
    prepTime: 20,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Japanese",
    categoryId: 1,
    authorId: 1,
    ingredients: [
      { name: "Chicken thighs", amount: "600", unit: "g" },
      { name: "Soy sauce", amount: "1/2", unit: "cup" },
      { name: "Mirin", amount: "1/4", unit: "cup" },
      { name: "Brown sugar", amount: "2", unit: "tbsp" },
      { name: "Garlic", amount: "2", unit: "cloves" },
      { name: "Ginger", amount: "1", unit: "tsp" },
      { name: "Sesame seeds", amount: "1", unit: "tbsp" }
    ],
    nutrition: {
      calories: 380,
      protein: 28,
      carbohydrates: 15,
      fat: 22,
      fiber: 1,
      sugar: 12,
      sodium: 1400,
      cholesterol: 85
    }
  },
  {
    title: "Vegetable Tempura",
    description: "Light and crispy battered vegetables served with dipping sauce",
    instructions: "1. Prepare tempura batter\n2. Cut vegetables into bite-sized pieces\n3. Heat oil to 350°F\n4. Dip vegetables in batter\n5. Fry until golden and crispy\n6. Serve with tempura sauce",
    prepTime: 25,
    cookTime: 15,
    servings: 4,
    difficulty: "Medium",
    cuisine: "Japanese",
    categoryId: 1,
    authorId: 1,
    ingredients: [
      { name: "Mixed vegetables", amount: "500", unit: "g" },
      { name: "All-purpose flour", amount: "1", unit: "cup" },
      { name: "Cornstarch", amount: "1/4", unit: "cup" },
      { name: "Ice water", amount: "1", unit: "cup" },
      { name: "Egg", amount: "1", unit: "large" },
      { name: "Vegetable oil", amount: "2", unit: "cups" }
    ],
    nutrition: {
      calories: 280,
      protein: 6,
      carbohydrates: 35,
      fat: 14,
      fiber: 4,
      sugar: 6,
      sodium: 200,
      cholesterol: 50
    }
  },

  // Thai Cuisine
  {
    title: "Pad Thai",
    description: "Stir-fried rice noodles with shrimp, tofu, and tamarind sauce",
    instructions: "1. Soak rice noodles\n2. Prepare tamarind sauce\n3. Stir-fry shrimp and tofu\n4. Add noodles and sauce\n5. Toss with bean sprouts and peanuts\n6. Serve with lime wedges",
    prepTime: 30,
    cookTime: 15,
    servings: 4,
    difficulty: "Medium",
    cuisine: "Thai",
    categoryId: 1,
    authorId: 1,
    ingredients: [
      { name: "Rice noodles", amount: "200", unit: "g" },
      { name: "Shrimp", amount: "300", unit: "g" },
      { name: "Firm tofu", amount: "200", unit: "g" },
      { name: "Bean sprouts", amount: "1", unit: "cup" },
      { name: "Tamarind paste", amount: "2", unit: "tbsp" },
      { name: "Fish sauce", amount: "3", unit: "tbsp" },
      { name: "Palm sugar", amount: "2", unit: "tbsp" }
    ],
    nutrition: {
      calories: 420,
      protein: 22,
      carbohydrates: 55,
      fat: 12,
      fiber: 3,
      sugar: 15,
      sodium: 1000,
      cholesterol: 120
    }
  },
  {
    title: "Green Curry",
    description: "Spicy coconut curry with chicken and vegetables",
    instructions: "1. Make green curry paste\n2. Cook chicken until done\n3. Add coconut milk and curry paste\n4. Simmer with vegetables\n5. Season with fish sauce and sugar\n6. Serve with jasmine rice",
    prepTime: 20,
    cookTime: 25,
    servings: 4,
    difficulty: "Medium",
    cuisine: "Thai",
    categoryId: 1,
    authorId: 1,
    ingredients: [
      { name: "Chicken breast", amount: "500", unit: "g" },
      { name: "Coconut milk", amount: "400", unit: "ml" },
      { name: "Green curry paste", amount: "3", unit: "tbsp" },
      { name: "Thai eggplant", amount: "200", unit: "g" },
      { name: "Thai basil", amount: "1/2", unit: "cup" },
      { name: "Fish sauce", amount: "2", unit: "tbsp" },
      { name: "Palm sugar", amount: "1", unit: "tbsp" }
    ],
    nutrition: {
      calories: 380,
      protein: 28,
      carbohydrates: 12,
      fat: 26,
      fiber: 3,
      sugar: 8,
      sodium: 800,
      cholesterol: 70
    }
  }
];

export async function populateRecipes() {
  try {
    console.log('🌱 Starting to populate recipes...');

    // Get the first user (assuming there's at least one user)
    const user = await dbUtils.get('SELECT id FROM users LIMIT 1');
    if (!user) {
      console.log('❌ No users found. Please create a user first.');
      return;
    }

    // Get the first category (Main Course)
    const category = await dbUtils.get('SELECT id FROM categories WHERE name = "Main Course" LIMIT 1');
    if (!category) {
      console.log('❌ No categories found. Please initialize the database first.');
      return;
    }

    for (const recipeData of sampleRecipes) {
      // Insert recipe
      const recipeResult = await dbUtils.run(
        `INSERT INTO recipes (title, description, instructions, prep_time, cook_time, servings, difficulty, cuisine, category_id, author_id)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          recipeData.title,
          recipeData.description,
          recipeData.instructions,
          recipeData.prepTime,
          recipeData.cookTime,
          recipeData.servings,
          recipeData.difficulty,
          recipeData.cuisine,
          category.id,
          user.id
        ]
      );

      const recipeId = recipeResult.lastID;

      // Insert ingredients
      for (const ingredient of recipeData.ingredients) {
        await dbUtils.run(
          `INSERT INTO ingredients (name, amount, unit, recipe_id)
           VALUES (?, ?, ?, ?)`,
          [ingredient.name, ingredient.amount, ingredient.unit, recipeId]
        );
      }

      // Insert nutrition information
      await dbUtils.run(
        `INSERT INTO nutrition (recipe_id, calories, protein, carbohydrates, fat, fiber, sugar, sodium, cholesterol)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          recipeId,
          recipeData.nutrition.calories,
          recipeData.nutrition.protein,
          recipeData.nutrition.carbohydrates,
          recipeData.nutrition.fat,
          recipeData.nutrition.fiber,
          recipeData.nutrition.sugar,
          recipeData.nutrition.sodium,
          recipeData.nutrition.cholesterol
        ]
      );

      console.log(`✅ Added recipe: ${recipeData.title}`);
    }

    console.log('🎉 Successfully populated all recipes!');
  } catch (error) {
    console.error('❌ Error populating recipes:', error);
  }
}

// Run the script if called directly
if (require.main === module) {
  populateRecipes().then(() => {
    process.exit(0);
  });
}
