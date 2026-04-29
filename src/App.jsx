import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import GoalsList from './pages/GoalsList'
import CreateGoal from './pages/CreateGoal'
import GoalDetails from './pages/GoalDetails'
import Categories from './pages/Categories'
import Settings from './pages/Settings'
import NotFound from './pages/NotFound'


const App = () => (
  <Layout>
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/goals" element={<GoalsList />} />
      <Route path="/goals/new" element={<CreateGoal />} />
      <Route path="/goals/:id" element={<GoalDetails />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Layout>
)

export default App