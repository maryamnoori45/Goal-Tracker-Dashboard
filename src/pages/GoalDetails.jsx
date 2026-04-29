import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Edit3, Pause, Play, CheckCircle } from 'lucide-react'
import { useGoals } from '../context/GoalContext'
import { useLanguage } from '../context/LanguageContext'
import ProgressBar from '../components/ProgressBar'
import GoalProgress from '../components/GoalProgress'
import GoalForm from '../components/GoalForm'
import ProgressWheel from '../components/ProgressWheel'
import LoadingState from '../components/LoadingState'

const GoalDetails = () => {
  const { id } = useParams()
  const { goals, loading, updateGoal } = useGoals()
  const { t } = useLanguage()
  const navigate = useNavigate()

  if (loading) return <LoadingState />
  const goal = goals.find(g => g.id === id)
  if (!goal) return (
    <div className="text-center py-20">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4">Goal not found</h2>
      <button onClick={() => navigate('/goals')} className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium">Back to Goals</button>
    </div>
  )

  if (window.location.pathname.includes('/edit')) return <GoalForm initialData={goal} />

  return (
    <div className="space-y-4 sm:space-y-6 max-w-4xl mx-auto animate-slide-up">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm sm:text-base">
        <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" /> Back
      </button>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">{goal.title}</h1>
            <div className="flex gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">{t(`goal.${goal.category}`)}</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300">{t(`goal.${goal.type}`)}</span>
            </div>
          </div>
          {goal.status !== 'completed' && (
            <div className="flex gap-2">
              <button onClick={() => navigate(`/goals/${goal.id}/edit`)} className="p-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600"><Edit3 className="w-4 h-4" /></button>
              <button onClick={() => updateGoal({...goal, status: goal.status === 'paused' ? 'active' : 'paused'})} className="p-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600">{goal.status === 'paused' ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}</button>
              <button onClick={() => updateGoal({...goal, status: 'completed', progress: goal.target})} className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600"><CheckCircle className="w-4 h-4" /></button>
            </div>
          )}
        </div>

        <div className="flex justify-center mb-6">
          <ProgressWheel progress={goal.progress} target={goal.target} size="xl" />
        </div>

        <ProgressBar progress={goal.progress} target={goal.target} size="lg" />

        <div className="grid grid-cols-2 gap-4 mt-4 text-xs sm:text-sm">
          <div><span className="text-gray-500 dark:text-gray-400">{t('goal.status')}:</span> <span className="font-semibold text-gray-900 dark:text-white capitalize">{goal.status}</span></div>
          <div><span className="text-gray-500 dark:text-gray-400">{t('goal.created')}:</span> <span className="font-semibold text-gray-900 dark:text-white">{new Date(goal.createdAt).toLocaleDateString()}</span></div>
          {goal.notes && <div className="col-span-2"><span className="text-gray-500 dark:text-gray-400">{t('goal.notes')}:</span> <p className="mt-1 text-gray-700 dark:text-gray-300">{goal.notes}</p></div>}
        </div>
      </div>

      {goal.status !== 'completed' && <GoalProgress goal={goal} />}
    </div>
  )
}

export default GoalDetails