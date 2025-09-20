import React, { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { Calendar, Clock, Users, Target, Plus, Star } from 'lucide-react';
import { mealPlanApi } from '../services/api';
import { DietTemplate } from '../types';
import LoadingSpinner from './LoadingSpinner';

interface DietTemplatesProps {
  onSelectTemplate?: (template: DietTemplate) => void;
}

const DietTemplates: React.FC<DietTemplatesProps> = ({ onSelectTemplate }) => {
  const [selectedTemplate, setSelectedTemplate] = useState<DietTemplate | null>(null);
  const [isCreatingPlan, setIsCreatingPlan] = useState(false);
  const [planName, setPlanName] = useState('');
  const [startDate, setStartDate] = useState('');

  const queryClient = useQueryClient();

  // Get diet templates
  const { data: templatesData, isLoading } = useQuery(
    'dietTemplates',
    mealPlanApi.getDietTemplates
  );

  const templates = templatesData?.data.templates || [];

  // Create meal plan from template mutation
  const createPlanMutation = useMutation(
    (data: { templateId: number; name: string; startDate: string }) => {
      return mealPlanApi.createMealPlanFromTemplate(data.templateId, {
        name: data.name,
        startDate: data.startDate
      });
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('mealPlans');
        setIsCreatingPlan(false);
        setSelectedTemplate(null);
        setPlanName('');
        setStartDate('');
      }
    }
  );

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getDietTypeIcon = (dietType: string) => {
    switch (dietType) {
      case 'mediterranean':
        return '🥗';
      case 'keto':
        return '🥑';
      case 'vegetarian':
        return '🌱';
      case 'weight_loss':
        return '⚖️';
      case 'muscle_building':
        return '💪';
      default:
        return '🍽️';
    }
  };

  const handleCreatePlan = () => {
    if (!selectedTemplate || !planName || !startDate) {
      return;
    }

    createPlanMutation.mutate({
      templateId: selectedTemplate.id!,
      name: planName,
      startDate
    });
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Diet Templates</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Choose from our pre-designed meal plans tailored for different dietary goals and lifestyles. 
          Each template includes carefully curated recipes and nutritional guidance.
        </p>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => (
          <div
            key={template.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => setSelectedTemplate(template)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <span className="text-3xl">{getDietTypeIcon(template.dietType)}</span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{template.name}</h3>
                  <span className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(template.difficulty)}`}>
                    {template.difficulty}
                  </span>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedTemplate(template);
                  setIsCreatingPlan(true);
                }}
                className="p-2 text-primary-600 hover:text-primary-800 hover:bg-primary-50 rounded-lg transition-colors"
                title="Create meal plan from template"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            <p className="text-gray-600 text-sm mb-4">{template.description}</p>

            <div className="space-y-2 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{template.durationDays} days</span>
              </div>
              <div className="flex items-center space-x-2">
                <Target className="w-4 h-4" />
                <span>{template.targetAudience}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Diet Type</span>
                <span className="text-sm font-medium text-gray-900 capitalize">
                  {template.dietType.replace('_', ' ')}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Plan Modal */}
      {isCreatingPlan && selectedTemplate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Create Meal Plan</h3>
              <button
                onClick={() => setIsCreatingPlan(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-2xl">{getDietTypeIcon(selectedTemplate.dietType)}</span>
                  <div>
                    <h4 className="font-medium text-gray-900">{selectedTemplate.name}</h4>
                    <span className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(selectedTemplate.difficulty)}`}>
                      {selectedTemplate.difficulty}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-gray-600">{selectedTemplate.description}</p>
                <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{selectedTemplate.durationDays} days</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Target className="w-3 h-3" />
                    <span>{selectedTemplate.targetAudience}</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Meal Plan Name
                </label>
                <input
                  type="text"
                  value={planName}
                  onChange={(e) => setPlanName(e.target.value)}
                  className="w-full input-field"
                  placeholder="e.g., My Mediterranean Diet Plan"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full input-field"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  onClick={() => setIsCreatingPlan(false)}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreatePlan}
                  disabled={!planName || !startDate || createPlanMutation.isLoading}
                  className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {createPlanMutation.isLoading ? (
                    <LoadingSpinner size="sm" />
                  ) : (
                    'Create Plan'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DietTemplates;
