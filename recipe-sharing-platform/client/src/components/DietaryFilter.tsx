import React, { useState, useEffect } from 'react';
import { useQuery } from 'react-query';
import { Filter, X, AlertTriangle, Shield, Heart, Ban } from 'lucide-react';
import { dietaryApi } from '../services/api';
import { AllergyFilter } from '../types';

interface DietaryFilterProps {
  onFilterChange: (filters: AllergyFilter) => void;
  currentFilters?: AllergyFilter;
}

const DietaryFilter: React.FC<DietaryFilterProps> = ({ onFilterChange, currentFilters = {} }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<AllergyFilter>(currentFilters);

  // Get common dietary preferences for filter options
  const { data: commonData } = useQuery(
    'commonDietaryPreferences',
    dietaryApi.getCommonDietaryPreferences
  );

  const commonPreferences = commonData?.data || { allergies: [], intolerances: [], diets: [], avoid: [] };

  useEffect(() => {
    onFilterChange(filters);
  }, [filters, onFilterChange]);

  const toggleFilter = (type: keyof AllergyFilter, value: string) => {
    setFilters(prev => {
      const currentArray = prev[type] || [];
      const newArray = currentArray.includes(value)
        ? currentArray.filter(item => item !== value)
        : [...currentArray, value];
      
      return {
        ...prev,
        [type]: newArray.length > 0 ? newArray : undefined
      };
    });
  };

  const clearAllFilters = () => {
    setFilters({});
  };

  const getFilterIcon = (type: string) => {
    switch (type) {
      case 'allergies':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'intolerances':
        return <Shield className="w-4 h-4 text-orange-500" />;
      case 'diets':
        return <Heart className="w-4 h-4 text-green-500" />;
      case 'avoid':
        return <Ban className="w-4 h-4 text-gray-500" />;
      default:
        return <Filter className="w-4 h-4 text-gray-500" />;
    }
  };

  const getActiveFilterCount = () => {
    return Object.values(filters).reduce((count, array) => {
      return count + (array ? array.length : 0);
    }, 0);
  };

  const activeFilterCount = getActiveFilterCount();

  return (
    <div className="relative">
      {/* Filter Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors ${
          activeFilterCount > 0
            ? 'bg-primary-50 border-primary-300 text-primary-700'
            : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
        }`}
      >
        <Filter className="w-4 h-4" />
        <span>Dietary Filters</span>
        {activeFilterCount > 0 && (
          <span className="bg-primary-500 text-white text-xs px-2 py-1 rounded-full">
            {activeFilterCount}
          </span>
        )}
      </button>

      {/* Filter Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-96 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Dietary Filters</h3>
              <div className="flex items-center space-x-2">
                {activeFilterCount > 0 && (
                  <button
                    onClick={clearAllFilters}
                    className="text-sm text-gray-500 hover:text-gray-700"
                  >
                    Clear All
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-6">
              {/* Allergies */}
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  {getFilterIcon('allergies')}
                  <h4 className="font-medium text-gray-900">Allergies</h4>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {commonPreferences.allergies.map((allergy) => (
                    <button
                      key={allergy}
                      onClick={() => toggleFilter('allergies', allergy)}
                      className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                        filters.allergies?.includes(allergy)
                          ? 'bg-red-50 border-red-300 text-red-700'
                          : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {allergy}
                    </button>
                  ))}
                </div>
              </div>

              {/* Intolerances */}
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  {getFilterIcon('intolerances')}
                  <h4 className="font-medium text-gray-900">Intolerances</h4>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {commonPreferences.intolerances.map((intolerance) => (
                    <button
                      key={intolerance}
                      onClick={() => toggleFilter('intolerances', intolerance)}
                      className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                        filters.intolerances?.includes(intolerance)
                          ? 'bg-orange-50 border-orange-300 text-orange-700'
                          : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {intolerance}
                    </button>
                  ))}
                </div>
              </div>

              {/* Diets */}
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  {getFilterIcon('diets')}
                  <h4 className="font-medium text-gray-900">Diets</h4>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {commonPreferences.diets.map((diet) => (
                    <button
                      key={diet}
                      onClick={() => toggleFilter('diets', diet)}
                      className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                        filters.diets?.includes(diet)
                          ? 'bg-green-50 border-green-300 text-green-700'
                          : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {diet}
                    </button>
                  ))}
                </div>
              </div>

              {/* Avoid */}
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  {getFilterIcon('avoid')}
                  <h4 className="font-medium text-gray-900">Avoid</h4>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {commonPreferences.avoid.map((avoid) => (
                    <button
                      key={avoid}
                      onClick={() => toggleFilter('avoid', avoid)}
                      className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                        filters.avoid?.includes(avoid)
                          ? 'bg-gray-50 border-gray-300 text-gray-700'
                          : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {avoid}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Active Filters Summary */}
            {activeFilterCount > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <h5 className="text-sm font-medium text-gray-700 mb-2">Active Filters:</h5>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(filters).map(([type, values]) => {
                    if (!values || values.length === 0) return null;
                    return values.map((value) => (
                      <span
                        key={`${type}-${value}`}
                        className="inline-flex items-center space-x-1 px-2 py-1 bg-primary-100 text-primary-800 text-xs rounded-full"
                      >
                        <span>{value}</span>
                        <button
                          onClick={() => toggleFilter(type as keyof AllergyFilter, value)}
                          className="text-primary-600 hover:text-primary-800"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ));
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default DietaryFilter;
