"use client"

interface HeadboardConfig {
  size: string
  style: string
  height: string
  fabric: string
  color: string
  details: string[]
  addons: string[]
}

const colorMap: Record<string, string> = {
  cream: "#F5F5DC",
  beige: "#D4C4A8",
  grey: "#808080",
  charcoal: "#36454F",
  black: "#1a1a1a",
  navy: "#1B2951",
  emerald: "#2E5D4B",
}

const sizeWidths: Record<string, number> = {
  single: 180,
  "three-quarter": 210,
  double: 260,
  queen: 290,
  king: 340,
}

const heightValues: Record<string, number> = {
  standard: 180,
  tall: 210,
  "extra-tall": 240,
}

export function HeadboardPreview({ config }: { config: HeadboardConfig }) {
  const color = colorMap[config.color] || "#36454F"
  const width = sizeWidths[config.size] || 290
  const height = heightValues[config.height] || 180
  const hasWings = config.style === "winged-sides" || config.details.includes("side-wings")
  const hasCurvedTop = config.style === "curved-top"
  const hasButtons = config.style === "button-tufted" || config.details.includes("buttons")
  const hasDiamondTufting = config.details.includes("diamond-tufting")
  const hasVerticalPanels = config.style === "vertical-panels"
  const hasGeometricPanels = config.style === "geometric-panels"
  const hasChannelLines = config.details.includes("channel-lines")
  
  // Calculate lighter and darker shades for depth
  const lighterColor = adjustBrightness(color, 20)
  const darkerColor = adjustBrightness(color, -15)

  return (
    <div className="bg-cream rounded-2xl p-8 aspect-square flex items-end justify-center overflow-hidden">
      <svg
        viewBox="0 0 400 320"
        className="w-full h-auto max-h-full"
        preserveAspectRatio="xMidYMax meet"
      >
        {/* Bed Frame / Mattress Indicator */}
        <rect
          x={(400 - width) / 2}
          y={280}
          width={width}
          height={30}
          rx={4}
          fill="#e8e0d0"
          stroke="#d4c8b8"
          strokeWidth={2}
        />

        {/* Main Headboard Shape */}
        {hasCurvedTop ? (
          <path
            d={`
              M ${(400 - width) / 2 + 10} 280
              L ${(400 - width) / 2 + 10} ${300 - height + 30}
              Q ${200} ${300 - height - 20} ${(400 + width) / 2 - 10} ${300 - height + 30}
              L ${(400 + width) / 2 - 10} 280
              Z
            `}
            fill={color}
            stroke={darkerColor}
            strokeWidth={3}
          />
        ) : hasWings ? (
          <>
            {/* Left Wing */}
            <path
              d={`
                M ${(400 - width) / 2 - 25} 280
                L ${(400 - width) / 2 - 25} ${300 - height + 60}
                L ${(400 - width) / 2 + 10} ${300 - height + 20}
                L ${(400 - width) / 2 + 10} 280
                Z
              `}
              fill={lighterColor}
              stroke={darkerColor}
              strokeWidth={2}
            />
            {/* Right Wing */}
            <path
              d={`
                M ${(400 + width) / 2 + 25} 280
                L ${(400 + width) / 2 + 25} ${300 - height + 60}
                L ${(400 + width) / 2 - 10} ${300 - height + 20}
                L ${(400 + width) / 2 - 10} 280
                Z
              `}
              fill={lighterColor}
              stroke={darkerColor}
              strokeWidth={2}
            />
            {/* Main Panel */}
            <rect
              x={(400 - width) / 2 + 10}
              y={300 - height}
              width={width - 20}
              height={height - 20}
              rx={8}
              fill={color}
              stroke={darkerColor}
              strokeWidth={3}
            />
          </>
        ) : (
          <rect
            x={(400 - width) / 2 + 10}
            y={300 - height}
            width={width - 20}
            height={height - 20}
            rx={8}
            fill={color}
            stroke={darkerColor}
            strokeWidth={3}
          />
        )}

        {/* Vertical Panels */}
        {hasVerticalPanels && (
          <>
            {[...Array(5)].map((_, i) => {
              const panelWidth = (width - 40) / 5
              const x = (400 - width) / 2 + 20 + i * panelWidth
              return (
                <rect
                  key={i}
                  x={x}
                  y={300 - height + 15}
                  width={panelWidth - 8}
                  height={height - 50}
                  rx={4}
                  fill={i % 2 === 0 ? lighterColor : color}
                  stroke={darkerColor}
                  strokeWidth={1}
                />
              )
            })}
          </>
        )}

        {/* Geometric Panels */}
        {hasGeometricPanels && (
          <>
            {[...Array(4)].map((_, i) => {
              const panelWidth = (width - 50) / 4
              const x = (400 - width) / 2 + 25 + i * panelWidth
              return (
                <g key={i}>
                  <rect
                    x={x}
                    y={300 - height + 20}
                    width={panelWidth - 10}
                    height={(height - 60) / 2}
                    rx={4}
                    fill={lighterColor}
                    stroke={darkerColor}
                    strokeWidth={1}
                  />
                  <rect
                    x={x}
                    y={300 - height + 30 + (height - 60) / 2}
                    width={panelWidth - 10}
                    height={(height - 60) / 2}
                    rx={4}
                    fill={lighterColor}
                    stroke={darkerColor}
                    strokeWidth={1}
                  />
                </g>
              )
            })}
          </>
        )}

        {/* Channel Lines */}
        {hasChannelLines && !hasVerticalPanels && !hasGeometricPanels && (
          <>
            {[...Array(7)].map((_, i) => {
              const y = 300 - height + 25 + i * ((height - 50) / 7)
              return (
                <line
                  key={i}
                  x1={(400 - width) / 2 + 25}
                  y1={y}
                  x2={(400 + width) / 2 - 25}
                  y2={y}
                  stroke={darkerColor}
                  strokeWidth={2}
                />
              )
            })}
          </>
        )}

        {/* Button Tufting Pattern */}
        {hasButtons && !hasVerticalPanels && !hasGeometricPanels && (
          <>
            {[...Array(4)].map((_, row) =>
              [...Array(6)].map((_, col) => {
                const btnX = (400 - width) / 2 + 40 + col * ((width - 60) / 5)
                const btnY = 300 - height + 35 + row * ((height - 60) / 3)
                return (
                  <circle
                    key={`btn-${row}-${col}`}
                    cx={btnX}
                    cy={btnY}
                    r={6}
                    fill={darkerColor}
                    stroke={lighterColor}
                    strokeWidth={1}
                  />
                )
              })
            )}
          </>
        )}

        {/* Diamond Tufting Pattern */}
        {hasDiamondTufting && !hasButtons && !hasVerticalPanels && !hasGeometricPanels && (
          <>
            {[...Array(3)].map((_, row) =>
              [...Array(4)].map((_, col) => {
                const diamondX = (400 - width) / 2 + 50 + col * ((width - 80) / 3)
                const diamondY = 300 - height + 45 + row * ((height - 80) / 2)
                const size = 20
                return (
                  <path
                    key={`diamond-${row}-${col}`}
                    d={`M ${diamondX} ${diamondY - size} L ${diamondX + size} ${diamondY} L ${diamondX} ${diamondY + size} L ${diamondX - size} ${diamondY} Z`}
                    fill="none"
                    stroke={darkerColor}
                    strokeWidth={2}
                  />
                )
              })
            )}
          </>
        )}

        {/* Pedestals */}
        {config.addons.includes("pedestals") && (
          <>
            <rect
              x={(400 - width) / 2 - 45}
              y={240}
              width={35}
              height={50}
              rx={4}
              fill={color}
              stroke={darkerColor}
              strokeWidth={2}
            />
            <rect
              x={(400 + width) / 2 + 10}
              y={240}
              width={35}
              height={50}
              rx={4}
              fill={color}
              stroke={darkerColor}
              strokeWidth={2}
            />
          </>
        )}

        {/* Bench */}
        {config.addons.includes("bench") && (
          <rect
            x={(400 - width * 0.6) / 2}
            y={295}
            width={width * 0.6}
            height={18}
            rx={4}
            fill={color}
            stroke={darkerColor}
            strokeWidth={2}
          />
        )}
      </svg>
    </div>
  )
}

// Helper function to adjust color brightness
function adjustBrightness(hex: string, percent: number): string {
  const num = parseInt(hex.replace("#", ""), 16)
  const amt = Math.round(2.55 * percent)
  const R = Math.min(255, Math.max(0, (num >> 16) + amt))
  const G = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amt))
  const B = Math.min(255, Math.max(0, (num & 0x0000ff) + amt))
  return `#${((1 << 24) + (R << 16) + (G << 8) + B).toString(16).slice(1)}`
}
