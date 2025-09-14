import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Target, 
  TrendingUp, 
  Calendar, 
  Utensils, 
  Activity,
  AlertCircle,
  CheckCircle,
  Info
} from 'lucide-react';
import { healthApi } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

interface HealthProfile {
  bmr: number;
  tdee: number;
  dailyCalorieGoal: number;
  proteinGoal: number;
  carbGoal: number;
  fatGoal: number;
  fiberGoal: number;
}

interface DietRecommendation {
  type: string;
  title: string;
  description: string;
  priority: number;
}

interface MealPlan {
  id: number;
  date: string;
  mealType: string;
  recipeId?: number;
  calories?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  recipe?: {
    title: string;
    image_url?: string;
  };
}

const HealthDashboard: React.FC = () => {
  const { user } = useAuth();
  const [healthProfile, setHealthProfile] = useState<HealthProfile | null>(null);
  const [recommendations, setRecommendations] = useState<DietRecommendation[]>([]);
  const [mealPlan, setMealPlan] = useState<MealPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadHealthData();
  }, []);

  const loadHealthData = async () => {
    try {
      setLoading(true);
      
      // Load health profile
      const profileResponse = await healthApi.getHealthProfile();
      if (profileResponse.success && profileResponse.data.profile) {
        setHealthProfile(profileResponse.data.profile);
      }

      // Load diet recommendations
      const recommendationsResponse = await healthApi.getDietRecommendations();
      if (recommendationsResponse.success) {
        setRecommendations(recommendationsResponse.data.recommendations || []);
      }

      // Load today's meal plan
      const today = new Date().toISOString().split('T')[0];
      const mealPlanResponse = await healthApi.getMealPlan(today);
      if (mealPlanResponse.success) {
        setMealPlan(mealPlanResponse.data || []);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const calculateBMI = () => {
    if (!user?.heightCm || !user?.weightKg) return null;
    return (user.weightKg / Math.pow(user.heightCm / 100, 2)).toFixed(1);
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { category: 'Underweight', color: 'text-blue-600' };
    if (bmi < 25) return { category: 'Normal', color: 'text-green-600' };
    if (bmi < 30) return { category: 'Overweight', color: 'text-yellow-600' };
    return { category: 'Obese', color: 'text-red-600' };
  };

  const getPriorityColor = (priority: number) => {
    switch (priority) {
      case 1: return 'border-l-red-500 bg-red-50';
      case 2: return 'border-l-yellow-500 bg-yellow-50';
      case 3: return 'border-l-blue-500 bg-blue-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  const getPriorityIcon = (priority: number) => {
    switch (priority) {
      case 1: return <AlertCircle className="h-5 w-5 text-red-500" />;
      case 2: return <Info className="h-5 w-5 text-yellow-500" />;
      case 3: return <CheckCircle className="h-5 w-5 text-blue-500" />;
      default: return <Info className="h-5 w-5 text-gray-500" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
        {error}
      </div>
    );
  }

  const bmi = calculateBMI();
  const bmiCategory = bmi ? getBMICategory(parseFloat(bmi)) : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Health Dashboard</h2>
        <p className="text-primary-100">
          Personalized nutrition insights and recommendations based on your health profile
        </p>
      </div>

      {/* Health Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* BMI Card */}
        {bmi && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">BMI</p>
                <p className="text-2xl font-bold text-gray-900">{bmi}</p>
                <p className={`text-sm font-medium ${bmiCategory?.color}`}>
                  {bmiCategory?.category}
                </p>
              </div>
              <Heart className="h-8 w-8 text-primary-600" />
            </div>
          </div>
        )}

        {/* Daily Calorie Goal */}
        {healthProfile && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Daily Calories</p>
                <p className="text-2xl font-bold text-gray-900">
                  {healthProfile.dailyCalorieGoal}
                </p>
                <p className="text-sm text-gray-500">kcal/day</p>
              </div>
              <Target className="h-8 w-8 text-green-600" />
            </div>
          </div>
        )}

        {/* BMR */}
        {healthProfile && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">BMR</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round(healthProfile.bmr)}
                </p>
                <p className="text-sm text-gray-500">kcal/day</p>
              </div>
              <Activity className="h-8 w-8 text-blue-600" />
            </div>
          </div>
        )}

        {/* TDEE */}
        {healthProfile && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">TDEE</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round(healthProfile.tdee)}
                </p>
                <p className="text-sm text-gray-500">kcal/day</p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-600" />
            </div>
          </div>
        )}
      </div>

      {/* Macronutrient Goals */}
      {healthProfile && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Macronutrient Goals</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{healthProfile.proteinGoal}g</div>
              <div className="text-sm text-gray-600">Protein</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{healthProfile.carbGoal}g</div>
              <div className="text-sm text-gray-600">Carbs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">{healthProfile.fatGoal}g</div>
              <div className="text-sm text-gray-600">Fat</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{healthProfile.fiberGoal}g</div>
              <div className="text-sm text-gray-600">Fiber</div>
            </div>
          </div>
        </div>
      )}

      {/* Diet Recommendations */}
      {recommendations.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Personalized Recommendations</h3>
          <div className="space-y-4">
            {recommendations.map((rec, index) => (
              <div
                key={index}
                className={`border-l-4 p-4 rounded-r-lg ${getPriorityColor(rec.priority)}`}
              >
                <div className="flex items-start space-x-3">
                  {getPriorityIcon(rec.priority)}
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{rec.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{rec.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Today's Meal Plan */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Today's Meal Plan</h3>
          <Calendar className="h-5 w-5 text-gray-400" />
        </div>
        
        {mealPlan.length > 0 ? (
          <div className="space-y-3">
            {mealPlan.map((meal) => (
              <div key={meal.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                <Utensils className="h-5 w-5 text-primary-600" />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 capitalize">{meal.mealType}</h4>
                  {meal.recipe ? (
                    <p className="text-sm text-gray-600">{meal.recipe.title}</p>
                  ) : (
                    <p className="text-sm text-gray-500">No meal planned</p>
                  )}
                </div>
                {meal.calories && (
                  <div className="text-sm text-gray-600">
                    {meal.calories} kcal
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <Utensils className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>No meals planned for today</p>
            <p className="text-sm">Start planning your meals to track your nutrition goals!</p>
          </div>
        )}
      </div>

      {/* Health Profile Setup */}
      {!healthProfile && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <Info className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-yellow-800">Complete Your Health Profile</h3>
              <p className="text-sm text-yellow-700 mt-1">
                To get personalized diet recommendations, please complete your health information in your profile settings.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HealthDashboard;
