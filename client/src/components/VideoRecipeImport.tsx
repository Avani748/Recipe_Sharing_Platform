import React, { useState } from 'react';
import { Youtube, Instagram, Plus, X, ChefHat, Clock, Users, Star } from 'lucide-react';

interface VideoRecipeImportProps {
  onClose: () => void;
  onImportRecipe: (recipe: any) => void;
}

const VideoRecipeImport: React.FC<VideoRecipeImportProps> = ({ onClose, onImportRecipe }) => {
  const [url, setUrl] = useState('');
  const [platform, setPlatform] = useState<'youtube' | 'instagram' | 'other'>('youtube');
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedRecipe, setExtractedRecipe] = useState<any>(null);

  const handleExtractRecipe = async () => {
    if (!url.trim()) return;

    setIsProcessing(true);
    
    // Simulate API call to extract recipe from video
    setTimeout(() => {
      const mockRecipe = {
        id: Date.now(),
        title: extractTitleFromUrl(url),
        description: `Recipe extracted from ${platform} video`,
        prepTime: Math.floor(Math.random() * 60) + 15,
        servings: Math.floor(Math.random() * 6) + 2,
        authorId: 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        instructions: generateMockInstructions(),
        cuisine: 'International',
        category: 'Main Course',
        difficulty: ['Easy', 'Medium', 'Hard'][Math.floor(Math.random() * 3)] as 'Easy' | 'Medium' | 'Hard',
        rating: 4.0 + Math.random(),
        ingredients: generateMockIngredients(),
        nutrition: {
          calories: Math.floor(Math.random() * 500) + 200,
          protein: Math.floor(Math.random() * 30) + 10,
          carbs: Math.floor(Math.random() * 50) + 20,
          fat: Math.floor(Math.random() * 25) + 5
        },
        sourceUrl: url,
        sourcePlatform: platform
      };
      
      setExtractedRecipe(mockRecipe);
      setIsProcessing(false);
    }, 2000);
  };

  const extractTitleFromUrl = (url: string) => {
    // Simple title extraction logic
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      return 'YouTube Recipe Video';
    } else if (url.includes('instagram.com')) {
      return 'Instagram Recipe Reel';
    }
    return 'Video Recipe';
  };

  const generateMockInstructions = () => {
    const steps = [
      'Prepare all ingredients as shown in the video',
      'Follow the cooking techniques demonstrated',
      'Adjust seasoning to taste',
      'Serve hot and enjoy!'
    ];
    return steps.join('\n\n');
  };

  const generateMockIngredients = () => {
    const ingredients = [
      'Main protein (as shown in video)',
      'Fresh vegetables',
      'Seasonings and spices',
      'Cooking oil',
      'Salt and pepper to taste'
    ];
    return ingredients;
  };

  const handleImport = () => {
    if (extractedRecipe) {
      onImportRecipe(extractedRecipe);
      onClose();
    }
  };

  const handleReset = () => {
    setUrl('');
    setExtractedRecipe(null);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <ChefHat className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Import Recipe from Video</h2>
              <p className="text-sm text-gray-600">Extract recipe details from YouTube or Instagram videos</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Platform Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Select Platform
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setPlatform('youtube')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  platform === 'youtube'
                    ? 'border-red-500 bg-red-50 text-red-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Youtube className="w-8 h-8 mx-auto mb-2" />
                <span className="text-sm font-medium">YouTube</span>
              </button>
              <button
                onClick={() => setPlatform('instagram')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  platform === 'instagram'
                    ? 'border-pink-500 bg-pink-50 text-pink-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Instagram className="w-8 h-8 mx-auto mb-2" />
                <span className="text-sm font-medium">Instagram</span>
              </button>
              <button
                onClick={() => setPlatform('other')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  platform === 'other'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Plus className="w-8 h-8 mx-auto mb-2" />
                <span className="text-sm font-medium">Other</span>
              </button>
            </div>
          </div>

          {/* URL Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Video URL
            </label>
            <div className="flex space-x-2">
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder={`Enter ${platform} video URL...`}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={handleExtractRecipe}
                disabled={!url.trim() || isProcessing}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isProcessing ? 'Extracting...' : 'Extract'}
              </button>
            </div>
          </div>

          {/* Processing State */}
          {isProcessing && (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Analyzing video and extracting recipe details...</p>
            </div>
          )}

          {/* Extracted Recipe Preview */}
          {extractedRecipe && (
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Extracted Recipe</h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">{extractedRecipe.title}</h4>
                  <p className="text-sm text-gray-600">{extractedRecipe.description}</p>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>{extractedRecipe.prepTime} min</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span>{extractedRecipe.servings} servings</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-gray-400" />
                    <span>{extractedRecipe.rating.toFixed(1)}</span>
                  </div>
                </div>

                <div>
                  <h5 className="font-medium text-gray-700 mb-2">Ingredients:</h5>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {extractedRecipe.ingredients.map((ingredient: string, index: number) => (
                      <li key={index} className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                        <span>{ingredient}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={handleImport}
                    className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Import Recipe
                  </button>
                  <button
                    onClick={handleReset}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Try Another
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Instructions */}
          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-2">How it works:</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Paste a YouTube or Instagram video URL</li>
              <li>• Our AI will analyze the video content</li>
              <li>• Recipe details will be automatically extracted</li>
              <li>• Review and import the recipe to your collection</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoRecipeImport;
