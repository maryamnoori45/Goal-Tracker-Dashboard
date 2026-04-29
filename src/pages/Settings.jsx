import React from 'react'
import { Sun, Moon, Globe } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'

const Settings = () => {
  const { darkMode, toggleTheme } = useTheme()
  const { language, toggleLanguage, t } = useLanguage()

  return (
    <div className="max-w-lg mx-auto space-y-4 sm:space-y-6 animate-slide-up">
      <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">{t('settings.title')}</h1>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">{t('settings.appearance')}</h3>
        <div className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
          <div className="flex items-center gap-3">
            {darkMode ? <Moon className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" /> : <Sun className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500" />}
            <div>
              <p className="font-medium text-gray-900 dark:text-white text-sm sm:text-base">{t('settings.theme')}</p>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{darkMode ? t('settings.dark') : t('settings.light')}</p>
            </div>
          </div>
          <button onClick={toggleTheme} className={`relative w-12 sm:w-14 h-6 sm:h-7 rounded-full transition-colors ${darkMode ? 'bg-blue-600' : 'bg-gray-300'}`}>
            <div className={`absolute top-0.5 w-5 sm:w-6 h-5 sm:h-6 rounded-full bg-white shadow-md transition-transform ${darkMode ? 'translate-x-6 sm:translate-x-7' : 'translate-x-0.5'}`}></div>
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">{t('settings.language')}</h3>
        <div className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" />
            <div>
              <p className="font-medium text-gray-900 dark:text-white text-sm sm:text-base">{t('settings.language')}</p>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{language === 'fa' ? 'فارسی (RTL)' : 'English (LTR)'}</p>
            </div>
          </div>
          <button onClick={toggleLanguage} className="px-4 sm:px-5 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium text-sm sm:text-base hover:shadow-lg transition-all">
            {language === 'fa' ? 'English' : 'فارسی'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Settings