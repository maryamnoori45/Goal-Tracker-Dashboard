import React from 'react'
import { useGoals } from '../context/GoalContext'
import { useLanguage } from '../context/LanguageContext'
import LoadingState from '../components/LoadingState'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'


const Categories = () => {
  const { goals, loading } = useGoals()
  const { t } = useLanguage()
  if (loading) return <LoadingState />

  const categories = ['health', 'study', 'work', 'personal', 'finance', 'other']
  const categoryStats = categories.map(cat => {
    const catGoals = goals.filter(g => g.category === cat)
    return {
      name: t(`goal.${cat}`),
      active: catGoals.filter(g => g.status === 'active' || g.status === 'paused').length,
      completed: catGoals.filter(g => g.status === 'completed').length,
      totalProgress: catGoals.length > 0 ? Math.round(catGoals.reduce((sum, g) => sum + (g.progress / g.target) * 100, 0) / catGoals.length) : 0
    }
  })

  return (
    <div className="space-y-4 md:space-y-6 animate-slide-up">
      <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">{t('categories.title')}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {categoryStats.map((stat) => (
          <div key={stat.name} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 md:p-5">
            <h3 className="text-base md:text-lg font-bold text-gray-900 dark:text-white mb-3 md:mb-4">{stat.name}</h3>
            <div className="space-y-2 md:space-y-3 text-sm md:text-base">
              <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">{t('categories.activeGoals')}</span><span className="font-semibold text-blue-600">{stat.active}</span></div>
              <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">{t('categories.completedGoals')}</span><span className="font-semibold text-green-600">{stat.completed}</span></div>
              <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">{t('categories.totalProgress')}</span><span className="font-semibold text-purple-600">{stat.totalProgress}%</span></div>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 md:p-6">
        <h3 className="text-base md:text-lg font-bold text-gray-900 dark:text-white mb-4">Category Progress Chart</h3>
        <div className="h-64 md:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryStats}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="active" fill="#3B82F6" name="Active" />
              <Bar dataKey="completed" fill="#10B981" name="Completed" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export default Categories