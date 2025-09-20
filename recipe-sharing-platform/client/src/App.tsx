import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import RecipeDetail from './pages/RecipeDetail'
import CreateRecipe from './pages/CreateRecipe'
import EditRecipe from './pages/EditRecipe'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import UserProfile from './pages/UserProfile'
import SavedRecipes from './pages/SavedRecipes'
import DietaryPreferencesPage from './pages/DietaryPreferencesPage'
import MealPlanning from './pages/MealPlanning'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={
          <Layout>
            <Home />
          </Layout>
        } />
        <Route path="/recipes/:id" element={
          <Layout>
            <RecipeDetail />
          </Layout>
        } />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={
          <ProtectedRoute>
            <Layout>
              <Profile />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/saved" element={
          <ProtectedRoute>
            <Layout>
              <SavedRecipes />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/create-recipe" element={
          <ProtectedRoute>
            <Layout>
              <CreateRecipe />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/recipes/:id/edit" element={
          <ProtectedRoute>
            <Layout>
              <EditRecipe />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/profile/:userId" element={
          <Layout>
            <UserProfile />
          </Layout>
        } />
        <Route path="/dietary-preferences" element={
          <ProtectedRoute>
            <Layout>
              <DietaryPreferencesPage />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/meal-planning" element={
          <ProtectedRoute>
            <Layout>
              <MealPlanning />
            </Layout>
          </ProtectedRoute>
        } />
      </Routes>
    </AuthProvider>
  )
}

export default App
