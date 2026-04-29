export const calculateStreak = (goals) => {
  const activeGoals = goals.filter(g => g.status === 'active')
  if (activeGoals.length === 0) return 0

  let currentStreak = 0
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  for (let i = 0; i < 365; i++) {
    const checkDate = new Date(today)
    checkDate.setDate(checkDate.getDate() - i)
    const dateStr = checkDate.toISOString().split('T')[0]

    const hasActivity = activeGoals.some(goal =>
      goal.logs?.some(log => log.date === dateStr)
    )

    if (hasActivity) {
      currentStreak++
    } else {
      break
    }
  }

  return currentStreak
}