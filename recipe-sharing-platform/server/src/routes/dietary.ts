import express from 'express';
import { protect } from '../middleware/auth';
import {
  getUserDietaryPreferences,
  addDietaryPreference,
  updateDietaryPreference,
  deleteDietaryPreference,
  getDietaryFilteredRecipes,
  getCommonDietaryPreferences
} from '../controllers/dietaryController';

const router = express.Router();

// Public routes
router.get('/common', getCommonDietaryPreferences);

// Protected routes
router.use(protect);

router.get('/preferences', getUserDietaryPreferences);
router.post('/preferences', addDietaryPreference);
router.put('/preferences/:id', updateDietaryPreference);
router.delete('/preferences/:id', deleteDietaryPreference);
router.get('/recipes', getDietaryFilteredRecipes);

export default router;
