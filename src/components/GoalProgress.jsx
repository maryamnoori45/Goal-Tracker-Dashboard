import React, { useState } from 'react'
import { Plus } from 'lucide-react'
import { useGoals } from '../context/GoalContext'
import { useLanguage } from '../context/LanguageContext'

const GoalProgress = ({ goal }) => {
  const [amount, setAmount] = useState(1)
  const { addProgress } = useGoals()
  const { t } = useLanguage()

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
      <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">{t('goal.addEntry')}</h3>
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
        <input type="number" value={amount} onChange={e => setAmount(e.target.value)} min="1"
          className="flex-1 px-3 py-2 sm:py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none focus:border-blue-500 text-sm sm:text-base" />
        <button onClick={() => { if (amount > 0) { addProgress(goal.id, parseInt(amount)); setAmount(1) } }}
          className="px-4 py-2 sm:py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base">
          <Plus className="w-4 h-4" /> {t('goal.addEntry')}
        </button>
      </div>
      <div className="mt-4 sm:mt-6">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-2 sm:mb-3 text-sm sm:text-base">{t('goal.history')}</h4>
        <div className="space-y-2 max-h-60 overflow-y-auto">
          {goal.logs?.slice().reverse().map((log, i) => (
            <div key={i} className="flex justify-between items-center p-2.5 sm:p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{log.date}</span>
              <span className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400">+{log.amount}</span>
            </div>
          ))}
          {(!goal.logs || goal.logs.length === 0) && (
            <p className="text-center text-xs sm:text-sm text-gray-500 dark:text-gray-400 py-4">No entries yet</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default GoalProgress