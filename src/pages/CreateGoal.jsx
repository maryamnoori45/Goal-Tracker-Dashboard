import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGoals } from '../context/GoalContext'
import { useLanguage } from '../context/LanguageContext'
import ProgressWheel from '../components/ProgressWheel'

const CreateGoal = () => {
  const { addGoal } = useGoals()
  const { t } = useLanguage()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    category: 'health',
    type: 'daily',
    target: 30,
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    notes: '',
  })

  const [errors, setErrors] = useState({})


  const [previewProgress, setPreviewProgress] = useState(0)
  const [previewTarget, setPreviewTarget] = useState(30)

  const update = (field, value) => {
    setForm(p => ({ ...p, [field]: value }))
    if (errors[field]) setErrors(p => ({ ...p, [field]: '' }))
    
   
    if (field === 'target') {
      setPreviewTarget(parseInt(value) || 1)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.title.trim()) errs.title = t('goal.required')
    if (!form.target || form.target < 1) errs.target = t('goal.required')
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    
    addGoal(form)
    navigate('/goals')
  }

  return (
    <div className="max-w-2xl mx-auto">
     
      <div className="flex justify-center mb-6 sm:mb-8">
        <ProgressWheel 
          progress={previewProgress} 
          target={previewTarget} 
          size="xl" 
        />
      </div>
      <p className="text-center text-sm text-gray-500 dark:text-gray-400 mb-6">
        Your goal will start at 0% and track progress to {form.target}
      </p>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 lg:p-8 animate-slide-up">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
          {t('goal.create')}
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('goal.title')} *</label>
            <input value={form.title} onChange={e => update('title', e.target.value)}
              className={`w-full px-3 py-2 sm:px-4 sm:py-2.5 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none text-sm sm:text-base transition-colors ${errors.title ? 'border-red-500' : 'border-gray-300 dark:border-gray-600 focus:border-blue-500'}`}
              placeholder="Goal title" />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('goal.category')}</label>
              <select value={form.category} onChange={e => update('category', e.target.value)}
                className="w-full px-3 py-2 sm:px-4 sm:py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none focus:border-blue-500 text-sm sm:text-base">
                {['health','study','work','personal','finance','other'].map(c => (
                  <option key={c} value={c}>{t(`goal.${c}`)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('goal.type')}</label>
              <select value={form.type} onChange={e => update('type', e.target.value)}
                className="w-full px-3 py-2 sm:px-4 sm:py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none focus:border-blue-500 text-sm sm:text-base">
                <option value="daily">{t('goal.daily')}</option>
                <option value="count">{t('goal.count')}</option>
                <option value="time">{t('goal.time')}</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('goal.target')} *</label>
            <input type="number" value={form.target} onChange={e => update('target', parseInt(e.target.value) || '')} min="1"
              className={`w-full px-3 py-2 sm:px-4 sm:py-2.5 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none text-sm sm:text-base transition-colors ${errors.target ? 'border-red-500' : 'border-gray-300 dark:border-gray-600 focus:border-blue-500'}`}
              placeholder="30" />
            {errors.target && <p className="text-red-500 text-xs mt-1">{errors.target}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('goal.startDate')}</label>
              <input type="date" value={form.startDate} onChange={e => update('startDate', e.target.value)}
                className="w-full px-3 py-2 sm:px-4 sm:py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none focus:border-blue-500 text-sm sm:text-base" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('goal.endDate')}</label>
              <input type="date" value={form.endDate} onChange={e => update('endDate', e.target.value)}
                className="w-full px-3 py-2 sm:px-4 sm:py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none focus:border-blue-500 text-sm sm:text-base" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('goal.notes')}</label>
            <textarea value={form.notes} onChange={e => update('notes', e.target.value)} rows="3"
              className="w-full px-3 py-2 sm:px-4 sm:py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none focus:border-blue-500 text-sm sm:text-base resize-none"
              placeholder="Optional notes..." />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <button type="submit" className="flex-1 px-6 py-2.5 sm:py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all text-sm sm:text-base">
            {t('goal.create')}
          </button>
          <button type="button" onClick={() => navigate(-1)} className="px-6 py-2.5 sm:py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-sm sm:text-base">
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateGoal