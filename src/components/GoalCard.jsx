import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Edit3, Trash2, Pause, Play, CheckCircle, Plus } from 'lucide-react'
import { useGoals } from '../context/GoalContext'
import { useLanguage } from '../context/LanguageContext'
import ProgressBar from './ProgressBar'
import ConfirmDialog from './ConfirmDialog'

const categoryBadge = {
  health: 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300',
  study: 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300',
  work: 'bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300',
  personal: 'bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300',
  finance: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-300',
  other: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
}

const GoalCard = ({ goal }) => {
  const [showConfirm, setShowConfirm] = useState(false)
  const { updateGoal, addProgress, deleteGoal } = useGoals()
  const { t } = useLanguage()
  const navigate = useNavigate()

  return (
    <>
      <div onClick={() => navigate(`/goals/${goal.id}`)} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-3 sm:p-4 cursor-pointer hover:shadow-lg transition-all duration-300 group">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white mb-2 truncate">{goal.title}</h3>
            <span className={`inline-block px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-xs font-semibold ${categoryBadge[goal.category] || categoryBadge.other}`}>
              {t(`goal.${goal.category}`)}
            </span>
          </div>
          <div className="flex gap-1 ml-2 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:flex">
            <button onClick={(e) => { e.stopPropagation(); navigate(`/goals/${goal.id}/edit`) }} className="p-1.5 text-gray-400 hover:text-blue-500 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
              <Edit3 className="w-3.5 h-3.5" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); setShowConfirm(true) }} className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <ProgressBar progress={goal.progress} target={goal.target} />

        <div className="flex items-center justify-between mt-3 gap-2 flex-wrap">
          <span className={`inline-block px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-xs font-semibold ${
            goal.status === 'active' ? 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300' :
            goal.status === 'paused' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-300' :
            'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300'
          }`}>
            {t(`goals.${goal.status}`)}
          </span>
          
          {goal.status !== 'completed' && (
            <div className="flex gap-1">
              <button onClick={(e) => { e.stopPropagation(); addProgress(goal.id) }} className="p-1.5 sm:p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
              <button onClick={(e) => { e.stopPropagation(); updateGoal({ ...goal, status: goal.status === 'paused' ? 'active' : 'paused' }) }} className="p-1.5 sm:p-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600">
                {goal.status === 'paused' ? <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
              </button>
              <button onClick={(e) => { e.stopPropagation(); updateGoal({ ...goal, status: 'completed', progress: goal.target }) }} className="p-1.5 sm:p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
      <ConfirmDialog isOpen={showConfirm} onClose={() => setShowConfirm(false)} onConfirm={() => { deleteGoal(goal.id); setShowConfirm(false) }} message={t('goal.confirmDelete')} />
    </>
  )
}

export default GoalCard;