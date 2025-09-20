import axios from 'axios';
import { 
  AuthResponse, 
  User, 
  Recipe, 
  RecipeComment, 
  ApiResponse, 
  PaginatedResponse, 
  RecipeFilters,
  Ingredient,
  Nutrition,
  RecipeListResponse,
  UserRecipeResponse,
  SavedRecipesResponse,
  Message,
  Conversation,
  PaginationInfo,
  Follow,
  Friend,
  FriendRequest,
  SocialStats,
  DietaryPreference,
  MealPlan,
  MealPlanRecipe,
  DietTemplate,
  NutritionalSummary
} from '../types';

const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:3001/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  register: async (userData: {
    username: string;
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
  }): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  login: async (credentials: {
    email: string;
    password: string;
  }): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  getProfile: async (): Promise<ApiResponse<{ user: User; stats: any }>> => {
    const response = await api.get('/auth/profile');
    return response.data;
  },

  updateProfile: async (userData: FormData): Promise<ApiResponse<{ user: User }>> => {
    const response = await api.put('/auth/profile', userData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

// Recipe API
export const recipeApi = {
  getRecipes: async (filters: RecipeFilters = {}): Promise<RecipeListResponse> => {
    const response = await api.get('/recipes', { params: filters });
    return response.data;
  },

  getRecipe: async (id: number): Promise<ApiResponse<Recipe & { ingredients: Ingredient[]; nutrition: Nutrition; tags: string[] }>> => {
    const response = await api.get(`/recipes/${id}`);
    return response.data;
  },

  createRecipe: async (recipeData: FormData): Promise<ApiResponse<{ recipe: Recipe }>> => {
    const response = await api.post('/recipes', recipeData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  updateRecipe: async (id: number, recipeData: FormData): Promise<ApiResponse<{ recipe: Recipe }>> => {
    const response = await api.put(`/recipes/${id}`, recipeData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  deleteRecipe: async (id: number): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/recipes/${id}`);
    return response.data;
  },

  rateRecipe: async (id: number, rating: number): Promise<ApiResponse<null>> => {
    const response = await api.post(`/recipes/${id}/rate`, { rating });
    return response.data;
  },

  commentOnRecipe: async (id: number, content: string): Promise<ApiResponse<{ comment: RecipeComment }>> => {
    const response = await api.post(`/recipes/${id}/comment`, { content });
    return response.data;
  },

  saveRecipe: async (id: number): Promise<ApiResponse<null>> => {
    const response = await api.post(`/recipes/${id}/save`);
    return response.data;
  },

  unsaveRecipe: async (id: number): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/recipes/${id}/save`);
    return response.data;
  },

  getSavedRecipes: async (page: number = 1, limit: number = 10): Promise<SavedRecipesResponse> => {
    const response = await api.get('/recipes/user/saved', { 
      params: { page, limit } 
    });
    return response.data;
  },

  getRecipeComments: async (id: number, page: number = 1, limit: number = 20): Promise<ApiResponse<{ comments: RecipeComment[]; pagination: PaginationInfo }>> => {
    const response = await api.get(`/recipes/${id}/comments`, { 
      params: { page, limit } 
    });
    return response.data;
  },
};

// User API
export const userApi = {
  getUserRecipes: async (userId: number, page: number = 1, limit: number = 10): Promise<UserRecipeResponse> => {
    const response = await api.get(`/users/${userId}/recipes`, { 
      params: { page, limit } 
    });
    return response.data;
  },

  getUserProfile: async (userId: number): Promise<ApiResponse<{ user: User; stats: any }>> => {
    const response = await api.get(`/users/${userId}/profile`);
    return response.data;
  },
};

// Message API
export const messageApi = {
  sendMessage: async (recipientId: number, content: string): Promise<ApiResponse<{ message: Message }>> => {
    const response = await api.post('/messages', { recipientId, content });
    return response.data;
  },

  getConversations: async (): Promise<ApiResponse<{ conversations: Conversation[] }>> => {
    const response = await api.get('/messages/conversations');
    return response.data;
  },

  getMessages: async (userId: number, page: number = 1, limit: number = 50): Promise<PaginatedResponse<Message[]>> => {
    const response = await api.get(`/messages/${userId}`, { 
      params: { page, limit } 
    });
    return response.data;
  },

  markMessagesAsRead: async (senderId?: number): Promise<ApiResponse<null>> => {
    const response = await api.put('/messages/read', { senderId });
    return response.data;
  },
};

// Social API
export const socialApi = {
  // Follow/Unfollow
  followUser: async (userId: number): Promise<ApiResponse<null>> => {
    const response = await api.post(`/social/follow/${userId}`);
    return response.data;
  },

  unfollowUser: async (userId: number): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/social/follow/${userId}`);
    return response.data;
  },

  getUserFollowers: async (userId: number, page: number = 1, limit: number = 20): Promise<PaginatedResponse<Follow[]>> => {
    const response = await api.get(`/social/followers/${userId}`, { 
      params: { page, limit } 
    });
    return response.data;
  },

  getUserFollowing: async (userId: number, page: number = 1, limit: number = 20): Promise<PaginatedResponse<Follow[]>> => {
    const response = await api.get(`/social/following/${userId}`, { 
      params: { page, limit } 
    });
    return response.data;
  },

  // Friends
  sendFriendRequest: async (userId: number): Promise<ApiResponse<null>> => {
    const response = await api.post(`/social/friends/request/${userId}`);
    return response.data;
  },

  acceptFriendRequest: async (userId: number): Promise<ApiResponse<null>> => {
    const response = await api.post(`/social/friends/accept/${userId}`);
    return response.data;
  },

  rejectFriendRequest: async (userId: number): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/social/friends/reject/${userId}`);
    return response.data;
  },

  removeFriend: async (userId: number): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/social/friends/${userId}`);
    return response.data;
  },

  getUserFriends: async (userId: number, page: number = 1, limit: number = 20): Promise<PaginatedResponse<Friend[]>> => {
    const response = await api.get(`/social/friends/${userId}`, { 
      params: { page, limit } 
    });
    return response.data;
  },

  getPendingFriendRequests: async (): Promise<ApiResponse<{ requests: FriendRequest[] }>> => {
    const response = await api.get('/social/friends/requests');
    return response.data;
  },

  // Recipe Social Interactions
  likeRecipe: async (recipeId: number): Promise<ApiResponse<null>> => {
    const response = await api.post(`/social/like/${recipeId}`);
    return response.data;
  },

  unlikeRecipe: async (recipeId: number): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/social/like/${recipeId}`);
    return response.data;
  },

  shareRecipe: async (recipeId: number, platform: string): Promise<ApiResponse<null>> => {
    const response = await api.post(`/social/share/${recipeId}`, { platform });
    return response.data;
  },

  getRecipeSocialStats: async (recipeId: number): Promise<ApiResponse<SocialStats>> => {
    const response = await api.get(`/social/stats/${recipeId}`);
    return response.data;
  },
};

// Dietary API
export const dietaryApi = {
  // Dietary Preferences
  getDietaryPreferences: async (): Promise<ApiResponse<{ preferences: DietaryPreference[] }>> => {
    const response = await api.get('/dietary/preferences');
    return response.data;
  },

  addDietaryPreference: async (preferenceData: {
    preferenceType: 'allergy' | 'intolerance' | 'diet' | 'avoid';
    preferenceName: string;
    severity?: 'mild' | 'moderate' | 'severe';
  }): Promise<ApiResponse<{ preference: DietaryPreference }>> => {
    const response = await api.post('/dietary/preferences', preferenceData);
    return response.data;
  },

  updateDietaryPreference: async (id: number, preferenceData: {
    preferenceType?: 'allergy' | 'intolerance' | 'diet' | 'avoid';
    preferenceName?: string;
    severity?: 'mild' | 'moderate' | 'severe';
  }): Promise<ApiResponse<{ preference: DietaryPreference }>> => {
    const response = await api.put(`/dietary/preferences/${id}`, preferenceData);
    return response.data;
  },

  deleteDietaryPreference: async (id: number): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/dietary/preferences/${id}`);
    return response.data;
  },

  // Filtered Recipes
  getDietaryFilteredRecipes: async (page: number = 1, limit: number = 10): Promise<RecipeListResponse> => {
    const response = await api.get('/dietary/recipes', { 
      params: { page, limit } 
    });
    return response.data;
  },

  // Common Preferences
  getCommonDietaryPreferences: async (): Promise<ApiResponse<{
    allergies: string[];
    intolerances: string[];
    diets: string[];
    avoid: string[];
  }>> => {
    const response = await api.get('/dietary/common');
    return response.data;
  },
};

// Meal Planning API
export const mealPlanApi = {
  // Meal Plans
  getMealPlans: async (page: number = 1, limit: number = 10): Promise<PaginatedResponse<MealPlan[]>> => {
    const response = await api.get('/meal-plans', { 
      params: { page, limit } 
    });
    return response.data;
  },

  getMealPlan: async (id: number): Promise<ApiResponse<MealPlan & { recipes: MealPlanRecipe[] }>> => {
    const response = await api.get(`/meal-plans/${id}`);
    return response.data;
  },

  createMealPlan: async (mealPlanData: {
    name: string;
    description?: string;
    startDate: string;
    endDate: string;
    recipes?: MealPlanRecipe[];
  }): Promise<ApiResponse<{ mealPlan: MealPlan }>> => {
    const response = await api.post('/meal-plans', mealPlanData);
    return response.data;
  },

  updateMealPlan: async (id: number, mealPlanData: {
    name?: string;
    description?: string;
    startDate?: string;
    endDate?: string;
    recipes?: MealPlanRecipe[];
  }): Promise<ApiResponse<{ mealPlan: MealPlan }>> => {
    const response = await api.put(`/meal-plans/${id}`, mealPlanData);
    return response.data;
  },

  deleteMealPlan: async (id: number): Promise<ApiResponse<null>> => {
    const response = await api.delete(`/meal-plans/${id}`);
    return response.data;
  },

  // Diet Templates
  getDietTemplates: async (): Promise<ApiResponse<{ templates: DietTemplate[] }>> => {
    const response = await api.get('/meal-plans/templates');
    return response.data;
  },

  getDietTemplate: async (id: number): Promise<ApiResponse<DietTemplate & { meals: any[] }>> => {
    const response = await api.get(`/meal-plans/templates/${id}`);
    return response.data;
  },

  createMealPlanFromTemplate: async (templateId: number, data: {
    name: string;
    startDate: string;
  }): Promise<ApiResponse<{ mealPlan: MealPlan }>> => {
    const response = await api.post(`/meal-plans/from-template/${templateId}`, data);
    return response.data;
  },

  // Nutrition
  getMealPlanNutrition: async (id: number): Promise<ApiResponse<{
    nutrition: NutritionalSummary;
    mealPlan: { startDate: string; endDate: string; durationDays: number };
  }>> => {
    const response = await api.get(`/meal-plans/${id}/nutrition`);
    return response.data;
  },
};

export default api;
