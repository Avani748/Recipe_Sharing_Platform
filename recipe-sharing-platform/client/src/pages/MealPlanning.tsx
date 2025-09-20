import React, { useState } from 'react';
import { useQuery } from 'react-query';
import { Calendar, Plus, FileText, Clock } from 'lucide-react';
import { mealPlanApi } from '../services/api';
import { MealPlan } from '../types';
import MealPlanCalendar from '../components/MealPlanCalendar';
import DietTemplates from '../components/DietTemplates';
import LoadingSpinner from '../components/LoadingSpinner';

const MealPlanning: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'plans' | 'templates'>('plans');
  const [selectedMealPlan, setSelectedMealPlan] = useState<MealPlan | null>(null);

  // Get user's meal plans
  const { data: mealPlansData, isLoading } = useQuery(
    'mealPlans',
    () => mealPlanApi.getMealPlans(1, 20)
  );

  const mealPlans = mealPlansData?.data || [];

  const tabs = [
    { key: 'plans', label: 'My Meal Plans', icon: Calendar },
    { key: 'templates', label: 'Diet Templates', icon: FileText }
  ];

  if (selectedMealPlan) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <button
              onClick={() => setSelectedMealPlan(null)}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <span>← Back to Meal Plans</span>
            </button>
          </div>

          <MealPlanCalendar 
            mealPlanId={selectedMealPlan.id!}
            onEdit={(mealPlan) => {
              // Handle edit functionality
              console.log('Edit meal plan:', mealPlan);
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Meal Planning</h1>
          <p className="text-gray-600">
            Plan your meals, track nutrition, and achieve your dietary goals with our comprehensive meal planning tools.
          </p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as any)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.key
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'plans' && (
              <div>
                {/* Meal Plans Header */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">My Meal Plans</h2>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
                    <Plus className="w-4 h-4" />
                    <span>Create New Plan</span>
                  </button>
                </div>

                {isLoading ? (
                  <div className="text-center py-12">
                    <LoadingSpinner />
                  </div>
                ) : mealPlans.length === 0 ? (
                  <div className="text-center py-12">
                    <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No meal plans yet</h3>
                    <p className="text-gray-600 mb-6">Create your first meal plan or choose from our diet templates.</p>
                    <div className="flex justify-center space-x-4">
                      <button className="flex items-center space-x-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
                        <Plus className="w-4 h-4" />
                        <span>Create Custom Plan</span>
                      </button>
                      <button 
                        onClick={() => setActiveTab('templates')}
                        className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <FileText className="w-4 h-4" />
                        <span>Browse Templates</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {mealPlans.map((mealPlan: MealPlan) => (
                      <div
                        key={mealPlan.id}
                        onClick={() => setSelectedMealPlan(mealPlan)}
                        className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{mealPlan.name}</h3>
                            {mealPlan.description && (
                              <p className="text-gray-600 text-sm mt-1">{mealPlan.description}</p>
                            )}
                          </div>
                          {mealPlan.isTemplate && (
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                              Template
                            </span>
                          )}
                        </div>

                        <div className="space-y-2 text-sm text-gray-500">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4" />
                            <span>
                              {new Date(mealPlan.startDate).toLocaleDateString()} - {new Date(mealPlan.endDate).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4" />
                            <span>
                              {Math.ceil((new Date(mealPlan.endDate).getTime() - new Date(mealPlan.startDate).getTime()) / (1000 * 60 * 60 * 24)) + 1} days
                            </span>
                          </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-500">Created</span>
                            <span className="text-gray-900">
                              {new Date(mealPlan.createdAt || '').toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'templates' && (
              <DietTemplates 
                onSelectTemplate={(template) => {
                  // Handle template selection
                  console.log('Selected template:', template);
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealPlanning;
