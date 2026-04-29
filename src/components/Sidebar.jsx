import React from 'react'
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Target, FolderOpen, Settings, Plus, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const Sidebar = ({ open, setOpen }) => {
  const { t } = useLanguage()
  const links = [
    { to: '/', icon: LayoutDashboard, label: t('app.dashboard'), end: true },
    { to: '/goals', icon: Target, label: t('app.goals') },
    { to: '/categories', icon: FolderOpen, label: t('app.categories') },
    { to: '/settings', icon: Settings, label: t('app.settings') },
  ]

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setOpen(false)}></div>}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 z-50 transform transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
          <NavLink to="/" className="flex items-center gap-2">
            <Target className="w-7 h-7 text-blue-600" />
            <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{t('app.title')}</span>
          </NavLink>
          <button onClick={() => setOpen(false)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="p-3 space-y-1">
          <NavLink to="/goals/new" onClick={() => setOpen(false)} className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-medium mb-3">
            <Plus className="w-5 h-5" /> {t('app.newGoal')}
          </NavLink>
          {links.map(({ to, icon: Icon, label, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)}
              className={({ isActive }) => `flex items-center gap-3 p-3 rounded-xl transition-all ${isActive ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
              <Icon className="w-5 h-5" /> {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  )
}

export default Sidebar;