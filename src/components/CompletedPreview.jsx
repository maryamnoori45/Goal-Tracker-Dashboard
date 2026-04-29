import React from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { useGoals } from '../context/GoalContext'
import { useLanguage } from '../context/LanguageContext'

const CompletedPreview = () => {
  const { goals } = useGoals()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const completedGoals = goals.filter(g => g.status === 'completed').slice(-3).reverse()

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">{t('dashboard.completedPreview')}</h3>
        {completedGoals.length > 0 && (
          <button onClick={() => navigate('/goals?filter=completed')} className="text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 text-xs sm:text-sm">
            View all <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
        )}
      </div>
      {completedGoals.length > 0 ? (
        <div className="space-y-2">
          {completedGoals.map(goal => (
            <div key={goal.id} className="flex items-center gap-3 p-2.5 sm:p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 dark:text-white text-sm truncate">{goal.title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{goal.progress}/{goal.target}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 py-4 sm:py-6">No completed goals yet</p>
      )}
    </div>
  )
}

export default CompletedPreview