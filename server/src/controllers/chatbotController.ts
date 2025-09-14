import { Request, Response } from 'express';
import { Database } from 'sqlite3';

// Enhanced recipe knowledge base for the chatbot
const recipeKnowledge = {
  cuisines: [
    'Italian', 'Mexican', 'Chinese', 'Indian', 'French', 'Japanese', 'Thai', 'Mediterranean', 'American', 'Korean',
    'Spanish', 'Greek', 'Turkish', 'Lebanese', 'Moroccan', 'Ethiopian', 'Brazilian', 'Peruvian', 'Vietnamese', 'Indonesian',
    'German', 'Russian', 'Polish', 'Hungarian', 'Swedish', 'Norwegian', 'Australian', 'Canadian', 'Caribbean', 'Filipino'
  ],
  ingredients: [
    'chicken', 'beef', 'pork', 'fish', 'salmon', 'shrimp', 'pasta', 'rice', 'potatoes', 'tomatoes',
    'onions', 'garlic', 'cheese', 'eggs', 'milk', 'butter', 'olive oil', 'flour', 'sugar', 'salt',
    'lamb', 'duck', 'turkey', 'seafood', 'tofu', 'mushrooms', 'bell peppers', 'spinach', 'broccoli', 'carrots',
    'ginger', 'lemongrass', 'coconut milk', 'curry leaves', 'cardamom', 'cinnamon', 'cumin', 'coriander', 'turmeric', 'paprika'
  ],
  cookingMethods: [
    'baking', 'grilling', 'frying', 'boiling', 'steaming', 'roasting', 'sautéing', 'braising', 'slow cooking',
    'stir-frying', 'deep-frying', 'pan-searing', 'poaching', 'blanching', 'smoking', 'fermenting', 'pickling', 'marinating'
  ],
  mealTypes: [
    'breakfast', 'lunch', 'dinner', 'snack', 'dessert', 'appetizer', 'main course', 'side dish',
    'brunch', 'tea time', 'late night', 'picnic', 'party food', 'comfort food', 'street food', 'fine dining'
  ],
  popularRecipes: {
    'Italian': [
      'Spaghetti Carbonara', 'Margherita Pizza', 'Risotto Milanese', 'Osso Buco', 'Tiramisu',
      'Bruschetta', 'Pasta Primavera', 'Chicken Parmigiana', 'Gnocchi', 'Panna Cotta'
    ],
    'Indian': [
      'Butter Chicken', 'Biryani', 'Dal Makhani', 'Tandoori Chicken', 'Palak Paneer',
      'Chicken Tikka Masala', 'Naan Bread', 'Samosa', 'Gulab Jamun', 'Mango Lassi'
    ],
    'Japanese': [
      'Sushi Rolls', 'Ramen', 'Teriyaki Chicken', 'Tempura', 'Miso Soup',
      'Chicken Katsu', 'Yakitori', 'Onigiri', 'Matcha Ice Cream', 'Takoyaki'
    ],
    'Korean': [
      'Bibimbap', 'Kimchi', 'Bulgogi', 'Korean BBQ', 'Japchae',
      'Tteokbokki', 'Korean Fried Chicken', 'Galbi', 'Hotteok', 'Bingsu'
    ],
    'Mexican': [
      'Tacos al Pastor', 'Guacamole', 'Chiles Rellenos', 'Mole Poblano', 'Churros',
      'Quesadillas', 'Enchiladas', 'Ceviche', 'Flan', 'Horchata'
    ],
    'Thai': [
      'Pad Thai', 'Tom Yum Soup', 'Green Curry', 'Mango Sticky Rice', 'Som Tam',
      'Massaman Curry', 'Thai Basil Chicken', 'Spring Rolls', 'Coconut Ice Cream', 'Thai Iced Tea'
    ],
    'French': [
      'Coq au Vin', 'Ratatouille', 'Bouillabaisse', 'Crème Brûlée', 'Croissants',
      'Beef Bourguignon', 'Quiche Lorraine', 'French Onion Soup', 'Macarons', 'Profiteroles'
    ],
    'Chinese': [
      'Kung Pao Chicken', 'Peking Duck', 'Dim Sum', 'Hot Pot', 'Sweet and Sour Pork',
      'Mapo Tofu', 'Xiaolongbao', 'Chow Mein', 'Mooncakes', 'Bubble Tea'
    ]
  }
};

const cookingTips = [
  "Always taste your food as you cook and adjust seasoning accordingly.",
  "Let meat rest for a few minutes after cooking to retain juices.",
  "Use a sharp knife for safer and more efficient cutting.",
  "Don't overcrowd the pan when sautéing - it lowers the temperature.",
  "Salt your pasta water generously - it should taste like the sea.",
  "Preheat your oven and pans for better cooking results.",
  "Use fresh herbs at the end of cooking for maximum flavor.",
  "Keep your workspace clean and organized while cooking.",
  "Read the entire recipe before you start cooking.",
  "Invest in good quality ingredients - they make a huge difference."
];

const commonQuestions = {
  'how to cook': 'I can help you with cooking techniques! What specific dish or ingredient would you like to cook?',
  'recipe': 'I\'d be happy to help you find a recipe! What type of dish are you looking for?',
  'ingredient': 'I can suggest recipes based on ingredients you have. What ingredients do you want to use?',
  'time': 'I can help you find quick recipes! How much time do you have for cooking?',
  'healthy': 'Great choice! I can suggest healthy recipes. Are you looking for low-carb, vegetarian, or another type of healthy option?',
  'easy': 'Perfect! I can suggest simple recipes that are easy to make. What type of cuisine interests you?'
};

export const chatWithBot = async (req: Request, res: Response) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Message is required and must be a string'
      });
    }

    const userMessage = message.toLowerCase().trim();
    let response = '';

    // Check for common questions
    for (const [keyword, answer] of Object.entries(commonQuestions)) {
      if (userMessage.includes(keyword)) {
        response = answer;
        break;
      }
    }

    // If no common question match, provide contextual responses
    if (!response) {
      // Check for cuisine mentions
      const mentionedCuisine = recipeKnowledge.cuisines.find(cuisine => 
        userMessage.includes(cuisine.toLowerCase())
      );

      // Check for ingredient mentions
      const mentionedIngredients = recipeKnowledge.ingredients.filter(ingredient => 
        userMessage.includes(ingredient.toLowerCase())
      );

      // Check for cooking method mentions
      const mentionedMethod = recipeKnowledge.cookingMethods.find(method => 
        userMessage.includes(method.toLowerCase())
      );

      // Check for meal type mentions
      const mentionedMealType = recipeKnowledge.mealTypes.find(mealType => 
        userMessage.includes(mealType.toLowerCase())
      );

      if (mentionedCuisine) {
        const recipes = (recipeKnowledge.popularRecipes as any)[mentionedCuisine] || [];
        const recipeList = recipes.slice(0, 5).join(', ');
        response = `Excellent choice! ${mentionedCuisine} cuisine offers incredible flavors. Here are some popular ${mentionedCuisine} dishes: ${recipeList}. Which one interests you most, or would you like me to suggest something specific?`;
      } else if (mentionedIngredients.length > 0) {
        const ingredientsList = mentionedIngredients.join(', ');
        response = `I see you're interested in cooking with ${ingredientsList}. I can suggest some great recipes using these ingredients! What type of dish would you like to make?`;
      } else if (mentionedMethod) {
        response = `${mentionedMethod.charAt(0).toUpperCase() + mentionedMethod.slice(1)} is a wonderful cooking technique! What would you like to ${mentionedMethod}? I can provide tips and recipe suggestions.`;
      } else if (mentionedMealType) {
        response = `Perfect! ${mentionedMealType.charAt(0).toUpperCase() + mentionedMealType.slice(1)} recipes are my specialty. Are you looking for something quick and easy, or do you have more time to spend in the kitchen?`;
      } else if (userMessage.includes('help') || userMessage.includes('what can you do')) {
        response = `I'm your recipe assistant! I can help you with:
        • Finding recipes by cuisine, ingredients, or cooking time
        • Suggesting cooking tips and techniques
        • Recommending dishes based on what you have
        • Answering cooking questions
        • Providing meal planning ideas
        
        Just ask me anything about cooking!`;
      } else if (userMessage.includes('tip') || userMessage.includes('advice')) {
        const randomTip = cookingTips[Math.floor(Math.random() * cookingTips.length)];
        response = `Here's a great cooking tip: ${randomTip} Would you like more tips or help with a specific recipe?`;
      } else if (userMessage.includes('hello') || userMessage.includes('hi') || userMessage.includes('hey')) {
        response = `Hello! I'm excited to help you with your cooking adventures! What would you like to cook today?`;
      } else if (userMessage.includes('thank')) {
        response = `You're very welcome! I'm always here to help with your cooking questions. Is there anything else you'd like to know?`;
      } else {
        // Default response with suggestions
        response = `I'd love to help you with that! I can assist with:
        • Recipe suggestions based on ingredients or cuisine
        • Cooking tips and techniques
        • Meal planning ideas
        • Answering cooking questions
        
        Could you be more specific about what you're looking for? For example, "Show me Italian recipes" or "What can I cook with chicken?"`;
      }
    }

    // Generate suggestions based on the response
    const suggestions = generateSuggestions(userMessage, response);

    return res.json({
      success: true,
      data: {
        message: response,
        suggestions: suggestions
      }
    });

  } catch (error) {
    console.error('Chatbot error:', error);
    return res.status(500).json({
      success: false,
      error: 'Sorry, I encountered an error. Please try again.'
    });
  }
};

function generateSuggestions(userMessage: string, response: string): string[] {
  const suggestions: string[] = [];
  
  if (response.includes('cuisine')) {
    suggestions.push('Show me Italian recipes', 'Mexican dinner ideas', 'Asian cooking tips');
  } else if (response.includes('ingredient')) {
    suggestions.push('Quick chicken recipes', 'Vegetarian pasta dishes', 'Seafood cooking tips');
  } else if (response.includes('time')) {
    suggestions.push('15-minute meals', '30-minute dinner recipes', 'Quick breakfast ideas');
  } else if (response.includes('healthy')) {
    suggestions.push('Low-carb recipes', 'Vegetarian options', 'High-protein meals');
  } else {
    suggestions.push('Show me popular recipes', 'Quick dinner ideas', 'Cooking tips for beginners');
  }
  
  return suggestions;
}

export const getCookingTips = async (req: Request, res: Response) => {
  try {
    const randomTips = cookingTips
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);

    return res.json({
      success: true,
      data: {
        tips: randomTips
      }
    });
  } catch (error) {
    console.error('Get cooking tips error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to fetch cooking tips'
    });
  }
};
