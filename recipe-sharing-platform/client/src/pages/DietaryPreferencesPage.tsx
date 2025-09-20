import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DietaryPreferences from '../components/DietaryPreferences';

const DietaryPreferencesPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Dietary Preferences</h1>
            <p className="text-gray-600">
              Manage your dietary preferences, allergies, and restrictions to get personalized recipe recommendations.
            </p>
          </div>

          <DietaryPreferences />
        </div>
      </div>
    </div>
  );
};

export default DietaryPreferencesPage;
