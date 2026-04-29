import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useGoals } from '../context/GoalContext'
import { useLanguage } from '../context/LanguageContext'
import GoalCard from '../components/GoalCard'
import EmptyState from '../components/EmptyState'
import LoadingState from '../components/LoadingState'

const GoalsList = () => {
  const { goals, loading } = useGoals()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('newest')

  const filtered = useMemo(() => {
    let result = filter === 'all' ? goals : goals.filter(g => g.status === filter)
    if (search) result = result.filter(g => g.title.toLowerCase().includes(search.toLowerCase()))
    return [...result].sort((a, b) => sort === 'newest' ? new Date(b.createdAt) - new Date(a.createdAt) : (b.progress/b.target) - (a.progress/a.target))
  }, [goals, filter, search, sort])

  if (loading) return <LoadingState />

  return (
    <div className="space-y-4 sm:space-y-6 animate-slide-up">
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder={t('goals.search')}
            className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:border-blue-500 text-sm sm:text-base" />
        </div>
        <select value={sort} onChange={e => setSort(e.target.value)}
          className="px-3 py-2 sm:py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:border-blue-500 text-sm sm:text-base sm:w-40">
          <option value="newest">{t('goals.newest')}</option>
          <option value="progress">{t('goals.progress')}</option>
        </select>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['all','active','completed','paused'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg font-medium text-xs sm:text-sm whitespace-nowrap transition-all ${filter === f ? 'bg-blue-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700'}`}>
            {t(`goals.${f}`)}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {filtered.map(goal => <GoalCard key={goal.id} goal={goal} />)}
        </div>
      ) : (
        <EmptyState message={t('goals.noGoals')} submessage={t('goals.createFirst')} actionLabel={t('app.newGoal')} onAction={() => navigate('/goals/new')} />
      )}
    </div>
  )
}

export default GoalsList