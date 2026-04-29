import React from 'react'
import { Target } from 'lucide-react'

const EmptyState = ({ message, submessage, actionLabel, onAction }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 sm:py-16 lg:py-20 px-4">
      <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4 sm:mb-6">
        <Target className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400 dark:text-gray-500" />
      </div>
      <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-2 text-center">{message}</h3>
      <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mb-4 sm:mb-6 text-center max-w-md">{submessage}</p>
      {actionLabel && onAction && (
        <button onClick={onAction} className="px-5 sm:px-6 py-2 sm:py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all text-sm sm:text-base">
          {actionLabel}
        </button>
      )}
    </div>
  )
}

export default EmptyState