import { useCountUp } from '../../hooks/useCountUp'

function AnimatedNumber({ 
  value, 
  duration = 2000, 
  prefix = '', 
  suffix = '', 
  decimals = 0,
  className = ''
}) {
  // Extract number from string like "10,000+" or "60%"
  const extractNumber = (str) => {
    if (typeof str === 'number') return str
    const match = str.toString().match(/[\d,]+\.?\d*/)
    if (!match) return 0
    return parseFloat(match[0].replace(/,/g, ''))
  }

  // Check if value has special characters
  const hasPlus = value.toString().includes('+')
  const hasPercent = value.toString().includes('%')
  const number = extractNumber(value)
  
  const { count, countRef } = useCountUp({ 
    end: number, 
    duration,
    enabled: true 
  })

  const formatNumber = (num) => {
    if (decimals > 0) {
      return num.toFixed(decimals)
    }
    return Math.floor(num).toLocaleString()
  }

  return (
    <span ref={countRef} className={className}>
      {prefix}{formatNumber(count)}{hasPlus ? '+' : ''}{hasPercent ? '%' : ''}{suffix}
    </span>
  )
}

export default AnimatedNumber

