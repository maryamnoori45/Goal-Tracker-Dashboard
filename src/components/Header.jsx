import React from 'react'
import { useLocation } from 'react-router-dom'
import { Menu, Sun, Moon } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'

const Header = ({ setSidebarOpen }) => {
  const { t, language, toggleLanguage } = useLanguage()
  const { darkMode, toggleTheme } = useTheme()
  const location = useLocation()

  const getTitle = () => {
    const p = location.pathname
    if (p === '/') return t('app.dashboard')
    if (p.startsWith('/goals/new')) return t('app.newGoal')
    if (p.startsWith('/goals/')) return 'Goal Details'
    if (p === '/goals') return t('app.goals')
    if (p === '/categories') return t('app.categories')
    if (p === '/settings') return t('app.settings')
    return t('app.title')
  }

  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-gray-900/95 backdrop-blur border-b border-gray-200 dark:border-gray-800 lg:pl-64">
      <div className="flex items-center justify-between px-3 md:px-4 lg:px-6 h-14 md:h-16">
        <div className="flex items-center gap-2 md:gap-3">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400">
            <Menu className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <h2 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">{getTitle()}</h2>
        </div>
        <div className="flex items-center gap-1.5 md:gap-2">
          <button onClick={toggleLanguage} className="px-2.5 py-1.5 md:px-3 md:py-2 text-xs md:text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            {language === 'fa' ? 'EN' : 'FA'}
          </button>
          <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors">
            {darkMode ? <Sun className="w-4 h-4 md:w-5 md:h-5" /> : <Moon className="w-4 h-4 md:w-5 md:h-5" />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header