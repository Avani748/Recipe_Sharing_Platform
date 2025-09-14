import React, { useState, useEffect } from 'react';
import { ShoppingCart, Plus, Check, X, Clock, Package, Trash2, Edit3 } from 'lucide-react';

interface ShoppingItem {
  id: string;
  name: string;
  category: string;
  quantity: string;
  unit: string;
  isCompleted: boolean;
  isFromPlanner: boolean;
  lastBought?: string;
  estimatedPrice?: number;
}

interface ShoppingListProps {
  mealPlans?: any[];
}

const ShoppingList: React.FC<ShoppingListProps> = ({ mealPlans }) => {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [newItem, setNewItem] = useState({ name: '', category: '', quantity: '', unit: '' });
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Mock previous purchases data
  const previousPurchases: { [key: string]: { lastBought: string; estimatedPrice: number } } = {
    'Rice': { lastBought: '2024-01-10', estimatedPrice: 2.50 },
    'Dal': { lastBought: '2024-01-08', estimatedPrice: 3.20 },
    'Onions': { lastBought: '2024-01-12', estimatedPrice: 1.80 },
    'Tomatoes': { lastBought: '2024-01-11', estimatedPrice: 2.00 },
    'Chicken': { lastBought: '2024-01-09', estimatedPrice: 8.50 },
    'Paneer': { lastBought: '2024-01-07', estimatedPrice: 4.50 },
    'Ginger': { lastBought: '2024-01-13', estimatedPrice: 1.20 },
    'Garlic': { lastBought: '2024-01-13', estimatedPrice: 1.50 },
    'Cumin': { lastBought: '2024-01-05', estimatedPrice: 2.80 },
    'Turmeric': { lastBought: '2024-01-05', estimatedPrice: 1.90 },
    'Coriander': { lastBought: '2024-01-12', estimatedPrice: 0.80 },
    'Green Chilies': { lastBought: '2024-01-12', estimatedPrice: 1.00 },
    'Oil': { lastBought: '2024-01-06', estimatedPrice: 3.50 },
    'Salt': { lastBought: '2024-01-04', estimatedPrice: 0.50 },
    'Bread': { lastBought: '2024-01-13', estimatedPrice: 2.20 },
    'Milk': { lastBought: '2024-01-13', estimatedPrice: 1.80 },
    'Eggs': { lastBought: '2024-01-12', estimatedPrice: 3.00 },
    'Potatoes': { lastBought: '2024-01-11', estimatedPrice: 1.50 },
    'Carrots': { lastBought: '2024-01-11', estimatedPrice: 1.20 },
    'Bell Peppers': { lastBought: '2024-01-10', estimatedPrice: 2.50 }
  };

  // Generate shopping items from meal plans
  useEffect(() => {
    const generateItemsFromPlans = () => {
      const newItems: ShoppingItem[] = [];
      
      if (!mealPlans || mealPlans.length === 0) return;
      
      mealPlans.forEach(plan => {
        const recipeIngredients = getIngredientsForRecipe(plan.recipe.title);
        recipeIngredients.forEach(ingredient => {
          const existingItem = newItems.find(item => 
            item.name.toLowerCase() === ingredient.name.toLowerCase()
          );
          
          if (existingItem) {
            // Update quantity if item already exists
            const currentQty = parseFloat(existingItem.quantity) || 0;
            const newQty = parseFloat(ingredient.quantity) || 0;
            existingItem.quantity = (currentQty + newQty).toString();
          } else {
            newItems.push({
              id: Date.now().toString() + Math.random(),
              name: ingredient.name,
              category: ingredient.category,
              quantity: ingredient.quantity,
              unit: ingredient.unit,
              isCompleted: false,
              isFromPlanner: true,
              lastBought: previousPurchases[ingredient.name]?.lastBought,
              estimatedPrice: previousPurchases[ingredient.name]?.estimatedPrice
            });
          }
        });
      });
      
      setItems(prevItems => {
        // Remove old planner items and add new ones
        const nonPlannerItems = prevItems.filter(item => !item.isFromPlanner);
        return [...nonPlannerItems, ...newItems];
      });
    };

    generateItemsFromPlans();
  }, [mealPlans]);

  const getIngredientsForRecipe = (recipeTitle: string) => {
    const ingredientsMap: { [key: string]: { name: string; quantity: string; unit: string; category: string }[] } = {
      'Avocado Toast': [
        { name: 'Bread', quantity: '2', unit: 'slices', category: 'Bakery' },
        { name: 'Avocado', quantity: '1', unit: 'piece', category: 'Produce' },
        { name: 'Salt', quantity: '1', unit: 'tsp', category: 'Spices' }
      ],
      'Poha': [
        { name: 'Rice Flakes', quantity: '1', unit: 'cup', category: 'Grains' },
        { name: 'Onions', quantity: '1', unit: 'medium', category: 'Produce' },
        { name: 'Green Chilies', quantity: '2', unit: 'pieces', category: 'Produce' },
        { name: 'Oil', quantity: '2', unit: 'tbsp', category: 'Cooking' },
        { name: 'Turmeric', quantity: '1', unit: 'tsp', category: 'Spices' }
      ],
      'Dal Rice': [
        { name: 'Rice', quantity: '1', unit: 'cup', category: 'Grains' },
        { name: 'Dal', quantity: '1', unit: 'cup', category: 'Grains' },
        { name: 'Onions', quantity: '1', unit: 'medium', category: 'Produce' },
        { name: 'Tomatoes', quantity: '2', unit: 'medium', category: 'Produce' },
        { name: 'Ginger', quantity: '1', unit: 'inch', category: 'Produce' },
        { name: 'Garlic', quantity: '3', unit: 'cloves', category: 'Produce' }
      ],
      'Chicken Caesar Salad': [
        { name: 'Chicken', quantity: '200', unit: 'g', category: 'Meat' },
        { name: 'Lettuce', quantity: '1', unit: 'head', category: 'Produce' },
        { name: 'Bread', quantity: '2', unit: 'slices', category: 'Bakery' },
        { name: 'Parmesan', quantity: '50', unit: 'g', category: 'Dairy' }
      ],
      'Butter Chicken': [
        { name: 'Chicken', quantity: '500', unit: 'g', category: 'Meat' },
        { name: 'Tomatoes', quantity: '3', unit: 'medium', category: 'Produce' },
        { name: 'Onions', quantity: '2', unit: 'medium', category: 'Produce' },
        { name: 'Ginger', quantity: '1', unit: 'inch', category: 'Produce' },
        { name: 'Garlic', quantity: '4', unit: 'cloves', category: 'Produce' },
        { name: 'Cumin', quantity: '1', unit: 'tsp', category: 'Spices' },
        { name: 'Turmeric', quantity: '1', unit: 'tsp', category: 'Spices' },
        { name: 'Oil', quantity: '3', unit: 'tbsp', category: 'Cooking' }
      ],
      'Palak Paneer': [
        { name: 'Paneer', quantity: '200', unit: 'g', category: 'Dairy' },
        { name: 'Spinach', quantity: '2', unit: 'cups', category: 'Produce' },
        { name: 'Onions', quantity: '1', unit: 'medium', category: 'Produce' },
        { name: 'Tomatoes', quantity: '2', unit: 'medium', category: 'Produce' },
        { name: 'Ginger', quantity: '1', unit: 'inch', category: 'Produce' },
        { name: 'Garlic', quantity: '3', unit: 'cloves', category: 'Produce' },
        { name: 'Cumin', quantity: '1', unit: 'tsp', category: 'Spices' },
        { name: 'Oil', quantity: '2', unit: 'tbsp', category: 'Cooking' }
      ]
    };

    return ingredientsMap[recipeTitle] || [];
  };

  const categories = ['all', 'Produce', 'Meat', 'Dairy', 'Grains', 'Spices', 'Cooking', 'Bakery'];

  const addItem = () => {
    if (newItem.name.trim()) {
      const item: ShoppingItem = {
        id: Date.now().toString(),
        name: newItem.name,
        category: newItem.category,
        quantity: newItem.quantity,
        unit: newItem.unit,
        isCompleted: false,
        isFromPlanner: false,
        lastBought: previousPurchases[newItem.name]?.lastBought,
        estimatedPrice: previousPurchases[newItem.name]?.estimatedPrice
      };
      
      setItems([...items, item]);
      setNewItem({ name: '', category: '', quantity: '', unit: '' });
      setShowAddForm(false);
    }
  };

  const toggleItem = (id: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    ));
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const filteredItems = selectedCategory === 'all' 
    ? items 
    : items.filter(item => item.category === selectedCategory);

  const completedItems = filteredItems.filter(item => item.isCompleted);
  const pendingItems = filteredItems.filter(item => !item.isCompleted);

  const totalEstimatedCost = items
    .filter(item => !item.isCompleted)
    .reduce((total, item) => total + (item.estimatedPrice || 0), 0);

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Shopping List</h2>
        <p className="text-gray-600">Manage your grocery shopping</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Items</p>
              <p className="text-2xl font-bold text-gray-800">{items.length}</p>
            </div>
            <ShoppingCart className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-green-600">{completedItems.length}</p>
            </div>
            <Check className="w-8 h-8 text-green-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Estimated Cost</p>
              <p className="text-2xl font-bold text-purple-600">${totalEstimatedCost.toFixed(2)}</p>
            </div>
            <Package className="w-8 h-8 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
          
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Item</span>
          </button>
        </div>

        {/* Add Item Form */}
        {showAddForm && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <input
                type="text"
                placeholder="Item name"
                value={newItem.name}
                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <select
                value={newItem.category}
                onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">Category</option>
                {categories.slice(1).map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Quantity"
                value={newItem.quantity}
                onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Unit"
                value={newItem.unit}
                onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="flex justify-end space-x-2 mt-3">
              <button
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={addItem}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Add Item
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Shopping List */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Shopping Items</h3>
        
        {/* Pending Items */}
        {pendingItems.length > 0 && (
          <div className="mb-6">
            <h4 className="text-md font-medium text-gray-700 mb-3">To Buy</h4>
            <div className="space-y-2">
              {pendingItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => toggleItem(item.id)}
                      className="w-5 h-5 border-2 border-gray-300 rounded hover:border-indigo-500 transition-colors"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-gray-800">{item.name}</span>
                        {item.isFromPlanner && (
                          <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                            From Planner
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-600">
                        {item.quantity} {item.unit} • {item.category}
                        {item.lastBought && (
                          <span className="ml-2 text-xs text-gray-500">
                            Last bought: {new Date(item.lastBought).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {item.estimatedPrice && (
                      <span className="text-sm font-medium text-gray-700">
                        ${item.estimatedPrice.toFixed(2)}
                      </span>
                    )}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1 hover:bg-red-100 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Completed Items */}
        {completedItems.length > 0 && (
          <div>
            <h4 className="text-md font-medium text-gray-700 mb-3">Completed</h4>
            <div className="space-y-2">
              {completedItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 bg-green-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => toggleItem(item.id)}
                      className="w-5 h-5 bg-green-500 rounded flex items-center justify-center"
                    >
                      <Check className="w-3 h-3 text-white" />
                    </button>
                    <div className="flex-1">
                      <span className="font-medium text-gray-800 line-through">{item.name}</span>
                      <div className="text-sm text-gray-600">
                        {item.quantity} {item.unit} • {item.category}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-1 hover:bg-red-100 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {filteredItems.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <ShoppingCart className="w-12 h-12 mx-auto mb-3 text-gray-400" />
            <p>No items in your shopping list</p>
            <p className="text-sm">Add items manually or plan meals to generate a list</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShoppingList;