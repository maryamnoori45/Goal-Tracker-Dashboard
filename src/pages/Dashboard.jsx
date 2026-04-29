import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Target, Trophy, Zap, TrendingUp } from 'lucide-react'
import { useGoals } from '../context/GoalContext'
import { useLanguage } from '../context/LanguageContext'
import StatsCard from '../components/StatsCard'
import QuickActions from '../components/QuickActions'
import CompletedPreview from '../components/CompletedPreview'
import GoalCard from '../components/GoalCard'
import EmptyState from '../components/EmptyState'
import LoadingState from '../components/LoadingState'

const Dashboard = () => {
  const { goals, stats, loading } = useGoals()
  const { t } = useLanguage()
  const navigate = useNavigate()
  if (loading) return <LoadingState />

  const activeGoals = goals.filter(g => g.status === 'active' || g.status === 'paused')

  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8 animate-slide-up">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatsCard icon={Target} label={t('dashboard.overallProgress')} value={activeGoals.length} color="blue" />
        <StatsCard icon={Trophy} label={t('dashboard.completedGoals')} value={stats.completedCount} color="green" />
        <StatsCard icon={TrendingUp} label={t('dashboard.streak')} value={`${stats.streak}d`} color="orange" />
        <StatsCard icon={Zap} label={t('dashboard.xpPoints')} value={`${stats.xpTotal} XP`} color="purple" />
      </div>

      <QuickActions />

      <div>
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">{t('dashboard.activeGoals')}</h2>
        {activeGoals.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {activeGoals.slice(0, 6).map(goal => <GoalCard key={goal.id} goal={goal} />)}
          </div>
        ) : (
          <EmptyState message={t('dashboard.noActiveGoals')} submessage={t('dashboard.startTracking')} actionLabel={t('dashboard.createGoal')} onAction={() => navigate('/goals/new')} />
        )}
      </div>

      <CompletedPreview />
    </div>
  )
}

export default Dashboard