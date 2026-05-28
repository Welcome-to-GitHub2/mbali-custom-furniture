"use client"

interface CouchConfig {
  type: string
  armStyle: string
  backrestStyle: string
  fabric: string
  color: string
  legStyle: string
  extras: string[]
}

const colorMap: Record<string, string> = {
  cream: "#F5F5DC",
  beige: "#D4C4A8",
  grey: "#808080",
  charcoal: "#36454F",
  black: "#1a1a1a",
  brown: "#5D4037",
  navy: "#1B2951",
  olive: "#556B2F",
}

export function CouchPreview({ config }: { config: CouchConfig }) {
  const color = colorMap[config.color] || "#808080"
  const lighterColor = adjustBrightness(color, 15)
  const darkerColor = adjustBrightness(color, -20)
  
  const isLShape = config.type === "l-shape"
  const isCorner = config.type === "corner"
  const isUShape = config.type === "u-shape"
  const isOccasional = config.type === "occasional"
  const is2Seater = config.type === "2-seater"
  const hasNoArms = config.armStyle === "no-arms"
  const isHighBack = config.backrestStyle === "high-back"
  const isTufted = config.backrestStyle === "tufted"
  const hasCushionBack = config.backrestStyle === "cushion-back"
  
  // Leg rendering
  const legColor = config.legStyle === "wood" ? "#8B4513" : 
                   config.legStyle === "metal" ? "#B0B0B0" : 
                   config.legStyle === "block" ? darkerColor : "transparent"
  const showLegs = config.legStyle !== "hidden"
  const legHeight = config.legStyle === "block" ? 8 : 12

  // Calculate dimensions based on type
  const baseWidth = is2Seater ? 180 : isOccasional ? 100 : isUShape ? 340 : isLShape || isCorner ? 280 : 240
  const baseDepth = 80
  const backHeight = isHighBack ? 70 : 50
  const seatHeight = 35

  return (
    <div className="bg-cream rounded-2xl p-8 aspect-square flex items-center justify-center overflow-hidden">
      <svg
        viewBox="0 0 400 300"
        className="w-full h-auto max-h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Main sofa group */}
        <g transform={`translate(${(400 - baseWidth) / 2}, ${150 - backHeight})`}>
          
          {/* U-Shape Extension (back) */}
          {isUShape && (
            <>
              {/* Left Wing */}
              <rect
                x={0}
                y={backHeight + 10}
                width={30}
                height={baseDepth + 40}
                rx={8}
                fill={color}
                stroke={darkerColor}
                strokeWidth={2}
              />
              {/* Right Wing */}
              <rect
                x={baseWidth - 30}
                y={backHeight + 10}
                width={30}
                height={baseDepth + 40}
                rx={8}
                fill={color}
                stroke={darkerColor}
                strokeWidth={2}
              />
            </>
          )}

          {/* L-Shape / Corner Extension */}
          {(isLShape || isCorner) && (
            <g>
              {/* Extension piece */}
              <rect
                x={baseWidth - 80}
                y={backHeight + 10}
                width={80}
                height={baseDepth + 30}
                rx={8}
                fill={color}
                stroke={darkerColor}
                strokeWidth={2}
              />
              {/* Extension back cushion */}
              <rect
                x={baseWidth - 75}
                y={backHeight + 15}
                width={30}
                height={baseDepth + 20}
                rx={6}
                fill={lighterColor}
                stroke={darkerColor}
                strokeWidth={1}
              />
              {/* Extension seat cushion */}
              <rect
                x={baseWidth - 40}
                y={backHeight + 35}
                width={35}
                height={baseDepth}
                rx={6}
                fill={lighterColor}
                stroke={darkerColor}
                strokeWidth={1}
              />
            </g>
          )}

          {/* Main Backrest */}
          <rect
            x={hasNoArms ? 5 : 20}
            y={0}
            width={isLShape || isCorner ? baseWidth - 100 : baseWidth - (hasNoArms ? 10 : 40)}
            height={backHeight}
            rx={isHighBack ? 12 : 8}
            fill={color}
            stroke={darkerColor}
            strokeWidth={2}
          />

          {/* Tufting on backrest */}
          {isTufted && (
            <>
              {[...Array(isOccasional ? 2 : is2Seater ? 4 : 6)].map((_, i) => (
                <circle
                  key={`tuft-${i}`}
                  cx={(hasNoArms ? 25 : 40) + i * ((isLShape || isCorner ? baseWidth - 140 : baseWidth - (hasNoArms ? 50 : 80)) / (isOccasional ? 1 : is2Seater ? 3 : 5))}
                  cy={backHeight / 2}
                  r={5}
                  fill={darkerColor}
                />
              ))}
            </>
          )}

          {/* Back cushions */}
          {hasCushionBack && (
            <>
              {[...Array(isOccasional ? 1 : is2Seater ? 2 : 3)].map((_, i) => {
                const cushionWidth = (isLShape || isCorner ? baseWidth - 130 : baseWidth - (hasNoArms ? 30 : 60)) / (isOccasional ? 1 : is2Seater ? 2 : 3)
                return (
                  <rect
                    key={`back-cushion-${i}`}
                    x={(hasNoArms ? 15 : 30) + i * cushionWidth}
                    y={8}
                    width={cushionWidth - 10}
                    height={backHeight - 16}
                    rx={8}
                    fill={lighterColor}
                    stroke={darkerColor}
                    strokeWidth={1}
                  />
                )
              })}
            </>
          )}

          {/* Main Seat Base */}
          <rect
            x={hasNoArms ? 0 : 15}
            y={backHeight}
            width={isLShape || isCorner ? baseWidth - 85 : baseWidth - (hasNoArms ? 0 : 30)}
            height={baseDepth}
            rx={8}
            fill={color}
            stroke={darkerColor}
            strokeWidth={2}
          />

          {/* Seat Cushions */}
          {[...Array(isOccasional ? 1 : is2Seater ? 2 : isUShape ? 3 : 3)].map((_, i) => {
            const cushionWidth = (isLShape || isCorner ? baseWidth - 115 : baseWidth - (hasNoArms ? 20 : 50)) / (isOccasional ? 1 : is2Seater ? 2 : 3)
            return (
              <rect
                key={`seat-cushion-${i}`}
                x={(hasNoArms ? 10 : 25) + i * cushionWidth}
                y={backHeight + 10}
                width={cushionWidth - 10}
                height={baseDepth - 20}
                rx={8}
                fill={lighterColor}
                stroke={darkerColor}
                strokeWidth={1}
              />
            )
          })}

          {/* Left Arm */}
          {!hasNoArms && (
            <rect
              x={0}
              y={config.armStyle === "slim-modern" ? 15 : 0}
              width={config.armStyle === "slim-modern" ? 12 : 20}
              height={backHeight + baseDepth - (config.armStyle === "slim-modern" ? 15 : 0)}
              rx={config.armStyle === "rounded" ? 10 : config.armStyle === "slim-modern" ? 6 : 4}
              fill={color}
              stroke={darkerColor}
              strokeWidth={2}
            />
          )}

          {/* Right Arm (not for L-shape right side) */}
          {!hasNoArms && !isLShape && !isCorner && (
            <rect
              x={baseWidth - (config.armStyle === "slim-modern" ? 12 : 20)}
              y={config.armStyle === "slim-modern" ? 15 : 0}
              width={config.armStyle === "slim-modern" ? 12 : 20}
              height={backHeight + baseDepth - (config.armStyle === "slim-modern" ? 15 : 0)}
              rx={config.armStyle === "rounded" ? 10 : config.armStyle === "slim-modern" ? 6 : 4}
              fill={color}
              stroke={darkerColor}
              strokeWidth={2}
            />
          )}

          {/* Legs */}
          {showLegs && (
            <>
              {/* Front Left */}
              <rect
                x={hasNoArms ? 10 : 25}
                y={backHeight + baseDepth - 5}
                width={8}
                height={legHeight}
                rx={config.legStyle === "wood" || config.legStyle === "block" ? 2 : 1}
                fill={legColor}
              />
              {/* Front Right */}
              <rect
                x={isLShape || isCorner ? baseWidth - 95 : baseWidth - (hasNoArms ? 18 : 33)}
                y={backHeight + baseDepth - 5}
                width={8}
                height={legHeight}
                rx={config.legStyle === "wood" || config.legStyle === "block" ? 2 : 1}
                fill={legColor}
              />
              {/* Back legs */}
              <rect
                x={hasNoArms ? 10 : 25}
                y={backHeight + 5}
                width={8}
                height={legHeight}
                rx={config.legStyle === "wood" || config.legStyle === "block" ? 2 : 1}
                fill={legColor}
              />
              <rect
                x={isLShape || isCorner ? baseWidth - 95 : baseWidth - (hasNoArms ? 18 : 33)}
                y={backHeight + 5}
                width={8}
                height={legHeight}
                rx={config.legStyle === "wood" || config.legStyle === "block" ? 2 : 1}
                fill={legColor}
              />
              
              {/* Additional legs for L-shape extension */}
              {(isLShape || isCorner) && (
                <>
                  <rect
                    x={baseWidth - 25}
                    y={backHeight + baseDepth + 20}
                    width={8}
                    height={legHeight}
                    rx={config.legStyle === "wood" || config.legStyle === "block" ? 2 : 1}
                    fill={legColor}
                  />
                  <rect
                    x={baseWidth - 70}
                    y={backHeight + baseDepth + 20}
                    width={8}
                    height={legHeight}
                    rx={config.legStyle === "wood" || config.legStyle === "block" ? 2 : 1}
                    fill={legColor}
                  />
                </>
              )}
            </>
          )}

          {/* Scatter Cushions */}
          {config.extras.includes("scatter-cushions") && (
            <>
              <ellipse
                cx={hasNoArms ? 40 : 55}
                cy={backHeight - 5}
                rx={18}
                ry={15}
                fill={adjustBrightness(color, 30)}
                stroke={darkerColor}
                strokeWidth={1}
              />
              {!isOccasional && (
                <ellipse
                  cx={isLShape || isCorner ? baseWidth - 130 : baseWidth - (hasNoArms ? 40 : 55)}
                  cy={backHeight - 5}
                  rx={18}
                  ry={15}
                  fill={adjustBrightness(color, -10)}
                  stroke={darkerColor}
                  strokeWidth={1}
                />
              )}
            </>
          )}
        </g>

        {/* Ottoman */}
        {config.extras.includes("ottoman") && (
          <g transform={`translate(${(400 - 70) / 2}, 230)`}>
            <rect
              x={0}
              y={0}
              width={70}
              height={40}
              rx={8}
              fill={color}
              stroke={darkerColor}
              strokeWidth={2}
            />
            <rect
              x={5}
              y={5}
              width={60}
              height={30}
              rx={6}
              fill={lighterColor}
              stroke={darkerColor}
              strokeWidth={1}
            />
            {showLegs && (
              <>
                <rect x={8} y={38} width={6} height={8} rx={1} fill={legColor} />
                <rect x={56} y={38} width={6} height={8} rx={1} fill={legColor} />
              </>
            )}
          </g>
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
