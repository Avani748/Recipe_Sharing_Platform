import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import MealPlanner from '../components/MealPlanner';

const MealPlannerPage: React.FC = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Please log in</h2>
          <p className="text-gray-600">You need to be logged in to use the meal planner.</p>
        </div>
      </div>
    );
  }

  return <MealPlanner userId={user.id} />;
};

export default MealPlannerPage;
