// A tiny SVG line chart. No library needed.

interface LineChartProps {
  data: number[]
  height?: number
}

export default function LineChart({ data, height = 240 }: LineChartProps) {
  const width = 600 // internal drawing width (the SVG scales to its container)
  const padding = 10

  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1 // avoid dividing by 0 if all values are equal

  // Turn every number into an "x,y" point
  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * width
      // SVG's y=0 is the TOP, so big values must get a SMALL y -> we flip it
      const y = height - padding - ((value - min) / range) * (height - padding * 2)
      return `${x},${y}`
    })
    .join(' ')

  return (
    <svg
      className="line-chart"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      style={{ height }}
    >
      {[0.25, 0.5, 0.75].map((fraction) => (
        <line
          key={fraction}
          className="line-chart__grid"
          x1={0}
          x2={width}
          y1={height * fraction}
          y2={height * fraction}
        />
      ))}
      <polyline className="line-chart__line" points={points} />
    </svg>
  )
}