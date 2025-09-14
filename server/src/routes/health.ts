import express from 'express';
import { protect } from '../middleware/auth';
import {
  calculateHealthProfile,
  getHealthProfile,
  getDietRecommendations,
  getMealPlan,
  addToMealPlan,
  getNutritionSummary
} from '../controllers/healthController';

const router = express.Router();

// All routes are protected
router.use(protect);

// Health profile routes
router.post('/calculate-profile', calculateHealthProfile);
router.get('/profile', getHealthProfile);

// Diet recommendations
router.get('/recommendations', getDietRecommendations);

// Meal planning routes
router.get('/meal-plan/:date', getMealPlan);
router.post('/meal-plan', addToMealPlan);

// Nutrition tracking
router.get('/nutrition-summary', getNutritionSummary);

export default router;
