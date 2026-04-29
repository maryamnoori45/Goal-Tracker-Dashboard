import React from 'react'

const ProgressWheel = ({ progress = 0, target = 1, size = 'lg' }) => {
  const percentage = Math.min(Math.round((progress / target) * 100), 100) || 0
  
  const sizes = {
    sm: { dim: 80, stroke: 6, text: 'text-lg' },
    md: { dim: 120, stroke: 8, text: 'text-xl' },
    lg: { dim: 160, stroke: 10, text: 'text-2xl' },
    xl: { dim: 200, stroke: 12, text: 'text-3xl' }
  }

  const { dim, stroke, text } = sizes[size] || sizes.lg
  const radius = (dim - stroke) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: dim, height: dim }}>
      <svg width={dim} height={dim} className="-rotate-90">
        <defs>
          <linearGradient id="wheelGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <circle
          cx={dim / 2} cy={dim / 2} r={radius}
          fill="none" stroke="currentColor" strokeWidth={stroke}
          className="text-gray-200 dark:text-gray-700"
        />
        <circle
          cx={dim / 2} cy={dim / 2} r={radius}
          fill="none" stroke="url(#wheelGradient)" strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="progress-circle"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`${text} font-bold text-gray-900 dark:text-white`}>{percentage}%</span>
        <span className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{progress}/{target}</span>
      </div>
    </div>
  )
}

export default ProgressWheel;