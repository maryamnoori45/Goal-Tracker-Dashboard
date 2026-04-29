import React from 'react'

const colors = {
  blue: 'from-blue-500 to-blue-600',
  green: 'from-green-500 to-green-600',
  purple: 'from-purple-500 to-purple-600',
  orange: 'from-orange-500 to-orange-600'
}

const StatsCard = ({ icon: Icon, label, value, color = 'blue' }) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-3 sm:p-4 flex items-center gap-3 sm:gap-4 hover:shadow-md transition-all">
    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${colors[color]} flex items-center justify-center flex-shrink-0`}>
      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
    </div>
    <div className="min-w-0">
      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">{label}</p>
      <p className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
    </div>
  </div>
)

export default StatsCard;