import React from 'react'

const LoadingState = () => (
  <div className="flex items-center justify-center py-20">
    <div className="flex flex-col items-center gap-4">
      <div className="w-10 h-10 sm:w-12 sm:h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">Loading...</p>
    </div>
  </div>
)

export default LoadingState