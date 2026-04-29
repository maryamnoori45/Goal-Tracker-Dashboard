import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, List } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const QuickActions = () => {
  const navigate = useNavigate()
  const { t } = useLanguage()

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
      <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">{t('dashboard.quickActions')}</h3>
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <button onClick={() => navigate('/goals/new')} className="flex items-center justify-center gap-2 p-2.5 sm:p-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all text-xs sm:text-sm font-medium">
          <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="hidden sm:inline">{t('dashboard.createGoal')}</span>
          <span className="sm:hidden">New</span>
        </button>
        <button onClick={() => navigate('/goals')} className="flex items-center justify-center gap-2 p-2.5 sm:p-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-xs sm:text-sm font-medium">
          <List className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="hidden sm:inline">{t('dashboard.viewAllGoals')}</span>
          <span className="sm:hidden">All</span>
        </button>
      </div>
    </div>
  )
}

export default QuickActions;