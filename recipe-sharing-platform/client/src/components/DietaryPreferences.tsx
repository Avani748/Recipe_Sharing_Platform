import React, { useState, useEffect } from 'react';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { Plus, X, AlertTriangle, Shield, Heart, Ban } from 'lucide-react';
import { dietaryApi } from '../services/api';
import { DietaryPreference } from '../types';
import LoadingSpinner from './LoadingSpinner';

interface DietaryPreferencesProps {
  onPreferencesChange?: (preferences: DietaryPreference[]) => void;
}

const DietaryPreferences: React.FC<DietaryPreferencesProps> = ({ onPreferencesChange }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newPreference, setNewPreference] = useState({
    preferenceType: 'allergy' as 'allergy' | 'intolerance' | 'diet' | 'avoid',
    preferenceName: '',
    severity: 'moderate' as 'mild' | 'moderate' | 'severe'
  });

  const queryClient = useQueryClient();

  // Get user's dietary preferences
  const { data: preferencesData, isLoading } = useQuery(
    'dietaryPreferences',
    dietaryApi.getDietaryPreferences,
    {
      onSuccess: (data) => {
        if (onPreferencesChange) {
          onPreferencesChange(data.data.preferences);
        }
      }
    }
  );

  // Get common dietary preferences for suggestions
  const { data: commonData } = useQuery(
    'commonDietaryPreferences',
    dietaryApi.getCommonDietaryPreferences
  );

  const preferences = preferencesData?.data.preferences || [];
  const commonPreferences = commonData?.data || { allergies: [], intolerances: [], diets: [], avoid: [] };

  // Add preference mutation
  const addPreferenceMutation = useMutation(dietaryApi.addDietaryPreference, {
    onSuccess: () => {
      queryClient.invalidateQueries('dietaryPreferences');
      setIsAdding(false);
      setNewPreference({
        preferenceType: 'allergy',
        preferenceName: '',
        severity: 'moderate'
      });
    },
  });

  // Delete preference mutation
  const deletePreferenceMutation = useMutation(dietaryApi.deleteDietaryPreference, {
    onSuccess: () => {
      queryClient.invalidateQueries('dietaryPreferences');
    },
  });

  const handleAddPreference = () => {
    if (newPreference.preferenceName.trim()) {
      addPreferenceMutation.mutate(newPreference);
    }
  };

  const handleDeletePreference = (id: number) => {
    if (window.confirm('Are you sure you want to remove this dietary preference?')) {
      deletePreferenceMutation.mutate(id);
    }
  };

  const getPreferenceIcon = (type: string) => {
    switch (type) {
      case 'allergy':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'intolerance':
        return <Shield className="w-4 h-4 text-orange-500" />;
      case 'diet':
        return <Heart className="w-4 h-4 text-green-500" />;
      case 'avoid':
        return <Ban className="w-4 h-4 text-gray-500" />;
      default:
        return <AlertTriangle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'mild':
        return 'bg-green-100 text-green-800';
      case 'moderate':
        return 'bg-yellow-100 text-yellow-800';
      case 'severe':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getSuggestions = () => {
    switch (newPreference.preferenceType) {
      case 'allergy':
        return commonPreferences.allergies;
      case 'intolerance':
        return commonPreferences.intolerances;
      case 'diet':
        return commonPreferences.diets;
      case 'avoid':
        return commonPreferences.avoid;
      default:
        return [];
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      {/* Current Preferences */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Dietary Preferences</h3>
        
        {preferences.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <AlertTriangle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>No dietary preferences set yet.</p>
            <p className="text-sm">Add your allergies, intolerances, diets, or foods to avoid.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {preferences.map((preference) => (
              <div
                key={preference.id}
                className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  {getPreferenceIcon(preference.preferenceType)}
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-900 capitalize">
                        {preference.preferenceName}
                      </span>
                      <span className={`px-2 py-1 text-xs rounded-full ${getSeverityColor(preference.severity)}`}>
                        {preference.severity}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500 capitalize">
                      {preference.preferenceType}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleDeletePreference(preference.id!)}
                  className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                  title="Remove preference"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add New Preference */}
      <div className="border-t pt-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Add Dietary Preference</h3>
          <button
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center space-x-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Preference</span>
          </button>
        </div>

        {isAdding && (
          <div className="bg-gray-50 p-6 rounded-lg space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type
                </label>
                <select
                  value={newPreference.preferenceType}
                  onChange={(e) => setNewPreference(prev => ({ 
                    ...prev, 
                    preferenceType: e.target.value as any 
                  }))}
                  className="w-full input-field"
                >
                  <option value="allergy">Allergy</option>
                  <option value="intolerance">Intolerance</option>
                  <option value="diet">Diet</option>
                  <option value="avoid">Avoid</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Severity
                </label>
                <select
                  value={newPreference.severity}
                  onChange={(e) => setNewPreference(prev => ({ 
                    ...prev, 
                    severity: e.target.value as any 
                  }))}
                  className="w-full input-field"
                >
                  <option value="mild">Mild</option>
                  <option value="moderate">Moderate</option>
                  <option value="severe">Severe</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={newPreference.preferenceName}
                  onChange={(e) => setNewPreference(prev => ({ 
                    ...prev, 
                    preferenceName: e.target.value 
                  }))}
                  className="w-full input-field"
                  placeholder="e.g., nuts, dairy, gluten"
                />
              </div>
            </div>

            {/* Suggestions */}
            {getSuggestions().length > 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Common {newPreference.preferenceType}s
                </label>
                <div className="flex flex-wrap gap-2">
                  {getSuggestions().map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => setNewPreference(prev => ({ 
                        ...prev, 
                        preferenceName: suggestion 
                      }))}
                      className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setIsAdding(false)}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddPreference}
                disabled={!newPreference.preferenceName.trim() || addPreferenceMutation.isLoading}
                className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {addPreferenceMutation.isLoading ? (
                  <LoadingSpinner size="sm" />
                ) : (
                  'Add Preference'
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DietaryPreferences;
