import React from 'react'

const ProgressBar = ({ progress, target, showLabel = true }) => {
  const percentage = Math.min(Math.round((progress / target) * 100), 100)

  return (
    <div className="w-full">
      <div className="w-full h-2 sm:h-2.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <div className="flex justify-between mt-2">
          <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">{progress} / {target}</span>
          <span className="text-xs sm:text-sm font-bold text-blue-600 dark:text-blue-400">{percentage}%</span>
        </div>
      )}
    </div>
  )
}

export default ProgressBar