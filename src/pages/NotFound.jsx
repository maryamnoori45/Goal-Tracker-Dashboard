import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Home } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const NotFound = () => {
  const navigate = useNavigate()
  const { t } = useLanguage()

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 animate-slide-up">
      <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">{t('notFound.title')}</h1>
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('notFound.message')}</h2>
      <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mb-6 sm:mb-8">The page you're looking for doesn't exist.</p>
      <button onClick={() => navigate('/')} className="px-5 sm:px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center gap-2 text-sm sm:text-base">
        <Home className="w-4 h-4 sm:w-5 sm:h-5" /> {t('notFound.goHome')}
      </button>
    </div>
  )
}

export default NotFound