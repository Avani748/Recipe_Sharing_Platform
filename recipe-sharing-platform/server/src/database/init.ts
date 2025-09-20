import sqlite3 from 'sqlite3';
import path from 'path';
import fs from 'fs';

const dbPath = process.env.DATABASE_URL || './data/recipes_new.db';

// Ensure data directory exists
const dataDir = path.dirname(dbPath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

export const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('✅ Database connection established');
    // Enable WAL mode for better concurrency
    db.run('PRAGMA journal_mode=WAL');
    // Set busy timeout to handle locks gracefully
    db.run('PRAGMA busy_timeout=30000');
    // Enable foreign keys
    db.run('PRAGMA foreign_keys=ON');
  }
});

// Graceful shutdown
let isShuttingDown = false;

process.on('SIGINT', () => {
  if (isShuttingDown) return;
  isShuttingDown = true;
  console.log('\n🔄 Closing database connection...');
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    } else {
      console.log('✅ Database connection closed');
    }
    process.exit(0);
  });
});

process.on('SIGTERM', () => {
  if (isShuttingDown) return;
  isShuttingDown = true;
  console.log('\n🔄 Closing database connection...');
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    } else {
      console.log('✅ Database connection closed');
    }
    process.exit(0);
  });
});

export async function initializeDatabase(): Promise<void> {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Users table
      db.run(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          username TEXT UNIQUE NOT NULL,
          email TEXT UNIQUE NOT NULL,
          password_hash TEXT NOT NULL,
          first_name TEXT,
          last_name TEXT,
          bio TEXT,
          profile_image TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Categories table
      db.run(`
        CREATE TABLE IF NOT EXISTS categories (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT UNIQUE NOT NULL,
          description TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Recipes table
      db.run(`
        CREATE TABLE IF NOT EXISTS recipes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          description TEXT,
          instructions TEXT NOT NULL,
          prep_time INTEGER,
          cook_time INTEGER,
          servings INTEGER,
          difficulty TEXT CHECK(difficulty IN ('Easy', 'Medium', 'Hard')),
          cuisine TEXT,
          image_url TEXT,
          author_id INTEGER NOT NULL,
          category_id INTEGER,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (author_id) REFERENCES users (id) ON DELETE CASCADE,
          FOREIGN KEY (category_id) REFERENCES categories (id) ON DELETE SET NULL
        )
      `);

      // Ingredients table
      db.run(`
        CREATE TABLE IF NOT EXISTS ingredients (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          amount TEXT NOT NULL,
          unit TEXT,
          recipe_id INTEGER NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (recipe_id) REFERENCES recipes (id) ON DELETE CASCADE
        )
      `);

      // Nutritional information table
      db.run(`
        CREATE TABLE IF NOT EXISTS nutrition (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          recipe_id INTEGER NOT NULL,
          calories INTEGER,
          protein REAL,
          carbohydrates REAL,
          fat REAL,
          fiber REAL,
          sugar REAL,
          sodium REAL,
          cholesterol REAL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (recipe_id) REFERENCES recipes (id) ON DELETE CASCADE
        )
      `);

      // Recipe ratings table
      db.run(`
        CREATE TABLE IF NOT EXISTS recipe_ratings (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          recipe_id INTEGER NOT NULL,
          user_id INTEGER NOT NULL,
          rating INTEGER CHECK(rating >= 1 AND rating <= 5) NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (recipe_id) REFERENCES recipes (id) ON DELETE CASCADE,
          FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
          UNIQUE(recipe_id, user_id)
        )
      `);

      // Recipe comments table
      db.run(`
        CREATE TABLE IF NOT EXISTS recipe_comments (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          recipe_id INTEGER NOT NULL,
          user_id INTEGER NOT NULL,
          content TEXT NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (recipe_id) REFERENCES recipes (id) ON DELETE CASCADE,
          FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
        )
      `);

      // Saved recipes table (favorites)
      db.run(`
        CREATE TABLE IF NOT EXISTS saved_recipes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          recipe_id INTEGER NOT NULL,
          user_id INTEGER NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (recipe_id) REFERENCES recipes (id) ON DELETE CASCADE,
          FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
          UNIQUE(recipe_id, user_id)
        )
      `);

      // Recipe tags table
      db.run(`
        CREATE TABLE IF NOT EXISTS recipe_tags (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT UNIQUE NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Recipe tag associations
      db.run(`
        CREATE TABLE IF NOT EXISTS recipe_tag_associations (
          recipe_id INTEGER NOT NULL,
          tag_id INTEGER NOT NULL,
          PRIMARY KEY (recipe_id, tag_id),
          FOREIGN KEY (recipe_id) REFERENCES recipes (id) ON DELETE CASCADE,
          FOREIGN KEY (tag_id) REFERENCES recipe_tags (id) ON DELETE CASCADE
        )
      `);

      // Messages table
      db.run(`
        CREATE TABLE IF NOT EXISTS messages (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          sender_id INTEGER NOT NULL,
          recipient_id INTEGER NOT NULL,
          content TEXT NOT NULL,
          is_read INTEGER DEFAULT 0,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (sender_id) REFERENCES users (id) ON DELETE CASCADE,
          FOREIGN KEY (recipient_id) REFERENCES users (id) ON DELETE CASCADE
        )
      `);

      // Follows table
      db.run(`
        CREATE TABLE IF NOT EXISTS follows (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          follower_id INTEGER NOT NULL,
          following_id INTEGER NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (follower_id) REFERENCES users (id) ON DELETE CASCADE,
          FOREIGN KEY (following_id) REFERENCES users (id) ON DELETE CASCADE,
          UNIQUE(follower_id, following_id)
        )
      `);

      // Friends table
      db.run(`
        CREATE TABLE IF NOT EXISTS friends (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          friend_id INTEGER NOT NULL,
          status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'accepted', 'blocked')),
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
          FOREIGN KEY (friend_id) REFERENCES users (id) ON DELETE CASCADE,
          UNIQUE(user_id, friend_id)
        )
      `);

      // Recipe shares table
      db.run(`
        CREATE TABLE IF NOT EXISTS recipe_shares (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          recipe_id INTEGER NOT NULL,
          user_id INTEGER NOT NULL,
          platform TEXT NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (recipe_id) REFERENCES recipes (id) ON DELETE CASCADE,
          FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
        )
      `);

      // Recipe likes table
      db.run(`
        CREATE TABLE IF NOT EXISTS recipe_likes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          recipe_id INTEGER NOT NULL,
          user_id INTEGER NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (recipe_id) REFERENCES recipes (id) ON DELETE CASCADE,
          FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
          UNIQUE(recipe_id, user_id)
        )
      `);

      // User dietary preferences table
      db.run(`
        CREATE TABLE IF NOT EXISTS user_dietary_preferences (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          preference_type TEXT NOT NULL CHECK(preference_type IN ('allergy', 'intolerance', 'diet', 'avoid')),
          preference_name TEXT NOT NULL,
          severity TEXT DEFAULT 'moderate' CHECK(severity IN ('mild', 'moderate', 'severe')),
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
          UNIQUE(user_id, preference_type, preference_name)
        )
      `);

      // Recipe ingredient allergens table
      db.run(`
        CREATE TABLE IF NOT EXISTS recipe_allergens (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          recipe_id INTEGER NOT NULL,
          allergen_name TEXT NOT NULL,
          ingredient_name TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (recipe_id) REFERENCES recipes (id) ON DELETE CASCADE
        )
      `);

      // Recipe substitutions table
      db.run(`
        CREATE TABLE IF NOT EXISTS recipe_substitutions (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          recipe_id INTEGER NOT NULL,
          original_ingredient TEXT NOT NULL,
          substitution_ingredient TEXT NOT NULL,
          substitution_reason TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (recipe_id) REFERENCES recipes (id) ON DELETE CASCADE
        )
      `);

      // Meal plans table
      db.run(`
        CREATE TABLE IF NOT EXISTS meal_plans (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          name TEXT NOT NULL,
          description TEXT,
          start_date DATE NOT NULL,
          end_date DATE NOT NULL,
          is_template INTEGER DEFAULT 0,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
        )
      `);

      // Meal plan recipes table
      db.run(`
        CREATE TABLE IF NOT EXISTS meal_plan_recipes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          meal_plan_id INTEGER NOT NULL,
          recipe_id INTEGER NOT NULL,
          meal_type TEXT NOT NULL CHECK(meal_type IN ('breakfast', 'lunch', 'dinner', 'snack')),
          day_of_week INTEGER NOT NULL CHECK(day_of_week >= 0 AND day_of_week <= 6),
          servings INTEGER DEFAULT 1,
          notes TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (meal_plan_id) REFERENCES meal_plans (id) ON DELETE CASCADE,
          FOREIGN KEY (recipe_id) REFERENCES recipes (id) ON DELETE CASCADE
        )
      `);

      // Nutritional goals table
      db.run(`
        CREATE TABLE IF NOT EXISTS nutritional_goals (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          goal_type TEXT NOT NULL CHECK(goal_type IN ('daily', 'weekly', 'monthly')),
          calories INTEGER,
          protein REAL,
          carbohydrates REAL,
          fat REAL,
          fiber REAL,
          sugar REAL,
          sodium REAL,
          cholesterol REAL,
          is_active INTEGER DEFAULT 1,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
        )
      `);

      // Diet templates table
      db.run(`
        CREATE TABLE IF NOT EXISTS diet_templates (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          description TEXT,
          diet_type TEXT NOT NULL,
          duration_days INTEGER DEFAULT 7,
          difficulty TEXT CHECK(difficulty IN ('Easy', 'Medium', 'Hard')),
          target_audience TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Diet template meals table
      db.run(`
        CREATE TABLE IF NOT EXISTS diet_template_meals (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          template_id INTEGER NOT NULL,
          day_number INTEGER NOT NULL,
          meal_type TEXT NOT NULL CHECK(meal_type IN ('breakfast', 'lunch', 'dinner', 'snack')),
          recipe_suggestions TEXT,
          nutritional_targets TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (template_id) REFERENCES diet_templates (id) ON DELETE CASCADE
        )
      `);

      // Insert default categories
      const defaultCategories = [
        'Appetizers', 'Main Course', 'Desserts', 'Beverages', 
        'Salads', 'Soups', 'Breads', 'Breakfast', 'Lunch', 'Dinner'
      ];

      defaultCategories.forEach(category => {
        db.run(`
          INSERT OR IGNORE INTO categories (name) VALUES (?)
        `, [category]);
      });

      // Insert default tags
      const defaultTags = [
        'vegetarian', 'vegan', 'gluten-free', 'dairy-free', 'keto', 
        'low-carb', 'high-protein', 'quick', 'healthy', 'comfort-food',
        'spicy', 'sweet', 'savory', 'family-friendly', 'date-night',
        'nut-free', 'soy-free', 'egg-free', 'shellfish-free', 'fish-free',
        'paleo', 'whole30', 'mediterranean', 'low-sodium', 'sugar-free'
      ];

      defaultTags.forEach(tag => {
        db.run(`
          INSERT OR IGNORE INTO recipe_tags (name) VALUES (?)
        `, [tag]);
      });

      // Insert default diet templates
      const defaultTemplates = [
        {
          name: 'Mediterranean Diet - 7 Days',
          description: 'A heart-healthy diet rich in fruits, vegetables, whole grains, and healthy fats',
          diet_type: 'mediterranean',
          duration_days: 7,
          difficulty: 'Easy',
          target_audience: 'General health, heart health'
        },
        {
          name: 'Keto Diet - 14 Days',
          description: 'Low-carb, high-fat diet for weight loss and metabolic health',
          diet_type: 'keto',
          duration_days: 14,
          difficulty: 'Medium',
          target_audience: 'Weight loss, metabolic health'
        },
        {
          name: 'Vegetarian Meal Plan - 7 Days',
          description: 'Plant-based meals rich in nutrients and protein',
          diet_type: 'vegetarian',
          duration_days: 7,
          difficulty: 'Easy',
          target_audience: 'Vegetarians, plant-based lifestyle'
        },
        {
          name: 'Weight Loss Plan - 30 Days',
          description: 'Balanced calorie-controlled meals for sustainable weight loss',
          diet_type: 'weight_loss',
          duration_days: 30,
          difficulty: 'Medium',
          target_audience: 'Weight loss, healthy lifestyle'
        },
        {
          name: 'Muscle Building - 21 Days',
          description: 'High-protein meals to support muscle growth and recovery',
          diet_type: 'muscle_building',
          duration_days: 21,
          difficulty: 'Hard',
          target_audience: 'Athletes, muscle building'
        }
      ];

      defaultTemplates.forEach(template => {
        db.run(`
          INSERT OR IGNORE INTO diet_templates (name, description, diet_type, duration_days, difficulty, target_audience)
          VALUES (?, ?, ?, ?, ?, ?)
        `, [template.name, template.description, template.diet_type, template.duration_days, template.difficulty, template.target_audience]);
      });

      db.run('PRAGMA foreign_keys = ON', (err) => {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      });
    });
  });
}

// Database utility functions
export const dbUtils = {
  get: (sql: string, params: any[] = []): Promise<any> => {
    return new Promise((resolve, reject) => {
      db.get(sql, params, (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  },

  all: (sql: string, params: any[] = []): Promise<any[]> => {
    return new Promise((resolve, reject) => {
      db.all(sql, params, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  },

  run: (sql: string, params: any[] = []): Promise<{ lastID: number; changes: number }> => {
    return new Promise((resolve, reject) => {
      db.run(sql, params, function(err) {
        if (err) reject(err);
        else resolve({ lastID: this.lastID, changes: this.changes });
      });
    });
  }
};
