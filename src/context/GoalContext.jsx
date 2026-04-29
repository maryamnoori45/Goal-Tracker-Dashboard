import React, { createContext, useContext, useState, useEffect } from 'react'

const GoalContext = createContext()
export const useGoals = () => useContext(GoalContext)

export const GoalProvider = ({ children }) => {
  const [goals, setGoals] = useState(() => {
    try {
      const saved = localStorage.getItem('goals')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(false)
  }, [])

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('goals', JSON.stringify(goals))
    }
  }, [goals, loading])

  const stats = {
    completedCount: goals.filter(g => g.status === 'completed').length,
    activeCount: goals.filter(g => g.status === 'active' || g.status === 'paused').length,
    xpTotal: goals.reduce((sum, g) => sum + (g.logs?.length || 0) * 20, 0),
    streak: (() => {
      const activeGoals = goals.filter(g => g.status === 'active')
      if (activeGoals.length === 0) return 0
      let streak = 0
      const today = new Date()
      for (let i = 0; i < 365; i++) {
        const d = new Date(today)
        d.setDate(d.getDate() - i)
        const dateStr = d.toISOString().split('T')[0]
        if (activeGoals.some(g => g.logs?.some(l => l.date === dateStr))) {
          streak++
        } else {
          break
        }
      }
      return streak
    })()
  }

  const addGoal = (goalData) => {
    const newGoal = {
      ...goalData,
      id: Date.now().toString(),
      progress: 0,
      status: 'active',
      logs: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    setGoals(prev => [...prev, newGoal])
  }

  const updateGoal = (updatedGoal) => {
    setGoals(prev => prev.map(g => 
      g.id === updatedGoal.id ? { ...updatedGoal, updatedAt: new Date().toISOString() } : g
    ))
  }

  const deleteGoal = (id) => {
    setGoals(prev => prev.filter(g => g.id !== id))
  }

  const addProgress = (goalId, amount = 1) => {
    setGoals(prev => prev.map(g => {
      if (g.id === goalId) {
        const newProgress = g.progress + amount
        return {
          ...g,
          progress: newProgress,
          status: newProgress >= g.target ? 'completed' : g.status,
          logs: [...g.logs, { date: new Date().toISOString().split('T')[0], amount }],
          updatedAt: new Date().toISOString()
        }
      }
      return g
    }))
  }

  return (
    <GoalContext.Provider value={{ goals, stats, loading, addGoal, updateGoal, deleteGoal, addProgress }}>
      {children}
    </GoalContext.Provider>
  )
}