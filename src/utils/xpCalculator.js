export const calculateXP = (amount) => {
  
  return amount * 20
}

export const calculateLevel = (xp) => {
  
  return Math.floor(Math.sqrt(xp / 100)) + 1
}

export const getXPForNextLevel = (currentLevel) => {
  return (currentLevel * currentLevel) * 100
}