import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import HealthDashboard from '../components/HealthDashboard';
import MealPlanner from '../components/MealPlanner';
import NutritionTracker from '../components/NutritionTracker';

const HealthPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Health & Nutrition</h1>
          <p className="mt-2 text-gray-600">
            Track your nutrition goals, plan meals, and get personalized recommendations
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="meal-planner">Meal Planner</TabsTrigger>
            <TabsTrigger value="nutrition">Nutrition Tracker</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="mt-6">
            <HealthDashboard />
          </TabsContent>

          <TabsContent value="meal-planner" className="mt-6">
            <MealPlanner />
          </TabsContent>

          <TabsContent value="nutrition" className="mt-6">
            <NutritionTracker />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default HealthPage;
