import express from 'express';
import { protect } from '../middleware/auth';
import {
  getUserMealPlans,
  getMealPlan,
  createMealPlan,
  updateMealPlan,
  deleteMealPlan,
  getDietTemplates,
  getDietTemplate,
  createMealPlanFromTemplate,
  getMealPlanNutrition
} from '../controllers/mealPlanController';

const router = express.Router();

// Public routes
router.get('/templates', getDietTemplates);
router.get('/templates/:id', getDietTemplate);

// Protected routes
router.use(protect);

router.get('/', getUserMealPlans);
router.get('/:id', getMealPlan);
router.post('/', createMealPlan);
router.put('/:id', updateMealPlan);
router.delete('/:id', deleteMealPlan);
router.post('/from-template/:templateId', createMealPlanFromTemplate);
router.get('/:id/nutrition', getMealPlanNutrition);

export default router;
