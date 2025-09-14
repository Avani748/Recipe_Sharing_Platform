import express from 'express';
import { chatWithBot, getCookingTips } from '../controllers/chatbotController';

const router = express.Router();

// Chat with the recipe assistant
router.post('/chat', chatWithBot);

// Get random cooking tips
router.get('/tips', getCookingTips);

export default router;
