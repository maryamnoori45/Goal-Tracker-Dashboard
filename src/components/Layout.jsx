import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, LayoutDashboard, Target, FolderOpen, Settings, Plus, Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'

const Layout = ({ children }) => {
  const [open, setOpen] = useState(false)
  const { darkMode, toggleTheme } = useTheme()
  const { t, language, toggleLanguage } = useLanguage()
  const location = useLocation()

  const getTitle = () => {
    const p = location.pathname
    if (p === '/') return t('app.dashboard')
    if (p.includes('/goals/new')) return t('app.newGoal')
    if (p === '/goals') return t('app.goals')
    if (p.includes('/goals/')) return 'Goal Details'
    if (p === '/categories') return t('app.categories')
    if (p === '/settings') return t('app.settings')
    return t('app.title')
  }

  const links = [
    { to: '/', icon: LayoutDashboard, label: t('app.dashboard') },
    { to: '/goals', icon: Target, label: t('app.goals') },
    { to: '/categories', icon: FolderOpen, label: t('app.categories') },
    { to: '/settings', icon: Settings, label: t('app.settings') },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {open && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setOpen(false)} />}
      
      <aside className={`fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 z-50 transform transition-transform duration-300 flex flex-col ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <Target className="w-7 h-7 text-blue-600 dark:text-blue-400" />
            <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{t('app.title')}</span>
          </Link>
          <button onClick={() => setOpen(false)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"><X className="w-5 h-5" /></button>
        </div>
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          <Link to="/goals/new" onClick={() => setOpen(false)} className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-medium mb-3 hover:shadow-lg transition-all">
            <Plus className="w-5 h-5" /> {t('app.newGoal')}
          </Link>
          {links.map(({ to, icon: Icon, label }) => (
            <Link key={to} to={to} onClick={() => setOpen(false)}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all text-sm ${
                (to === '/' ? location.pathname === '/' : location.pathname.startsWith(to))
                  ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}>
              <Icon className="w-5 h-5" /> {label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 bg-white/95 dark:bg-gray-800/95 backdrop-blur border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between px-4 h-14 sm:h-16">
            <div className="flex items-center gap-3">
              <button onClick={() => setOpen(true)} className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"><Menu className="w-5 h-5" /></button>
              <h1 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white truncate">{getTitle()}</h1>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={toggleLanguage} className="px-2.5 py-1.5 sm:px-3 sm:py-2 text-xs sm:text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium">{language === 'fa' ? 'EN' : 'FA'}</button>
              <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">{darkMode ? <Sun className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}</button>
            </div>
          </div>
        </header>
        <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">{children}</main>
      </div>
    </div>
  )
}

export default Layout