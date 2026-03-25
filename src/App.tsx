import { useState, useEffect, useRef } from 'react'

type Illusion = {
  id: number
  name: string
  description: string
  explanation: string
  category: string
  component: React.ReactNode
}

function App() {
  const [selectedIllusion, setSelectedIllusion] = useState<number>(0)
  const [showExplanation, setShowExplanation] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/30 backdrop-blur-sm border-b border-purple-500/30">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-center bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            🌀 Optical Illusion Showcase
          </h1>
          <p className="text-center text-gray-400 mt-2">
            Explore how your brain can be tricked by visual perception
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Illusion Selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {illusions.map((illusion, index) => (
            <button
              key={illusion.id}
              onClick={() => {
                setSelectedIllusion(index)
                setShowExplanation(false)
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedIllusion === index
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              {illusion.name}
            </button>
          ))}
        </div>

        {/* Main Illusion Display */}
        <div className="bg-black/40 backdrop-blur-md rounded-2xl border border-purple-500/30 overflow-hidden">
          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider">
                  {illusions[selectedIllusion].category}
                </span>
                <h2 className="text-3xl font-bold text-white mt-1">
                  {illusions[selectedIllusion].name}
                </h2>
              </div>
              <button
                onClick={() => setShowExplanation(!showExplanation)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  showExplanation
                    ? 'bg-cyan-500 text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                {showExplanation ? 'Hide Explanation' : 'Show Explanation'}
              </button>
            </div>

            <p className="text-gray-400 mb-6">{illusions[selectedIllusion].description}</p>

            {/* Illusion Container */}
            <div className="flex justify-center items-center min-h-[400px] bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-8">
              {illusions[selectedIllusion].component}
            </div>

            {/* Explanation Panel */}
            {showExplanation && (
              <div className="mt-6 p-6 bg-cyan-500/10 border border-cyan-500/30 rounded-xl">
                <h3 className="text-lg font-semibold text-cyan-400 mb-2">💡 How it works</h3>
                <p className="text-gray-300 leading-relaxed">
                  {illusions[selectedIllusion].explanation}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={() => {
              setSelectedIllusion((prev) => (prev > 0 ? prev - 1 : illusions.length - 1))
              setShowExplanation(false)
            }}
            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition-all"
          >
            ← Previous
          </button>
          <button
            onClick={() => {
              setSelectedIllusion((prev) => (prev < illusions.length - 1 ? prev + 1 : 0))
              setShowExplanation(false)
            }}
            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition-all"
          >
            Next →
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 py-6 border-t border-purple-500/20">
        <p className="text-center text-gray-500 text-sm">
          Optical illusions demonstrate the complex relationship between our eyes and brain
        </p>
      </footer>
    </div>
  )
}

// Hermann Grid Illusion
function HermannGrid() {
  const [showDots, setShowDots] = useState(true)
  const gridSize = 5

  return (
    <div className="flex flex-col items-center gap-6">
      <div
        className="grid gap-1 bg-white p-4 rounded-lg"
        style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
      >
        {Array.from({ length: gridSize * gridSize }).map((_, i) => (
          <div
            key={i}
            className={`w-16 h-16 bg-black transition-opacity duration-300 ${
              showDots ? '' : 'opacity-90'
            }`}
          />
        ))}
      </div>
      <div className="flex gap-4">
        <button
          onClick={() => setShowDots(!showDots)}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            showDots ? 'bg-purple-500 text-white' : 'bg-white/10 text-gray-300'
          }`}
        >
          {showDots ? 'Ghosts Active' : 'Ghosts Off'}
        </button>
      </div>
      <p className="text-gray-400 text-center text-sm max-w-md">
        👀 Look at the intersections between the squares. Do you see gray "ghost" dots?
        Try focusing on different intersections!
      </p>
    </div>
  )
}

// Müller-Lyer Illusion
function MullerLyre() {
  const [showMeasurement, setShowMeasurement] = useState(false)

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="space-y-12">
        {/* Arrow pointing in */}
        <div className="relative">
          <svg width="300" height="80" viewBox="0 0 300 80">
            <line x1="50" y1="40" x2="250" y2="40" stroke="white" strokeWidth="3" />
            <line x1="50" y1="40" x2="80" y2="15" stroke="white" strokeWidth="3" />
            <line x1="50" y1="40" x2="80" y2="65" stroke="white" strokeWidth="3" />
            <line x1="250" y1="40" x2="220" y2="15" stroke="white" strokeWidth="3" />
            <line x1="250" y1="40" x2="220" y2="65" stroke="white" strokeWidth="3" />
            {showMeasurement && (
              <>
                <line x1="50" y1="70" x2="250" y2="70" stroke="#10b981" strokeWidth="2" />
                <line x1="50" y1="65" x2="50" y2="75" stroke="#10b981" strokeWidth="2" />
                <line x1="250" y1="65" x2="250" y2="75" stroke="#10b981" strokeWidth="2" />
                <text x="150" y="78" fill="#10b981" fontSize="12" textAnchor="middle">200px</text>
              </>
            )}
          </svg>
        </div>

        {/* Arrow pointing out */}
        <div className="relative">
          <svg width="300" height="80" viewBox="0 0 300 80">
            <line x1="50" y1="40" x2="250" y2="40" stroke="white" strokeWidth="3" />
            <line x1="50" y1="40" x2="80" y2="65" stroke="white" strokeWidth="3" />
            <line x1="50" y1="40" x2="80" y2="15" stroke="white" strokeWidth="3" />
            <line x1="250" y1="40" x2="220" y2="65" stroke="white" strokeWidth="3" />
            <line x1="250" y1="40" x2="220" y2="15" stroke="white" strokeWidth="3" />
            {showMeasurement && (
              <>
                <line x1="50" y1="70" x2="250" y2="70" stroke="#10b981" strokeWidth="2" />
                <line x1="50" y1="65" x2="50" y2="75" stroke="#10b981" strokeWidth="2" />
                <line x1="250" y1="65" x2="250" y2="75" stroke="#10b981" strokeWidth="2" />
                <text x="150" y="78" fill="#10b981" fontSize="12" textAnchor="middle">200px</text>
              </>
            )}
          </svg>
        </div>
      </div>
      <button
        onClick={() => setShowMeasurement(!showMeasurement)}
        className={`px-4 py-2 rounded-lg font-medium transition-all ${
          showMeasurement ? 'bg-green-500 text-white' : 'bg-white/10 text-gray-300'
        }`}
      >
        {showMeasurement ? 'Hide Measurement' : 'Reveal Truth'}
      </button>
      <p className="text-gray-400 text-center text-sm max-w-md">
        Which line looks longer? They're actually the same length! Click to reveal the measurement.
      </p>
    </div>
  )
}

// Rotating Snakes Illusion
function RotatingSnakes() {
  const [isAnimating, setIsAnimating] = useState(false)

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="grid grid-cols-4 gap-4">
        {Array.from({ length: 16 }).map((_, i) => (
          <div
            key={i}
            className={`w-16 h-16 rounded-full relative overflow-hidden ${isAnimating ? 'animate-spin' : ''}`}
            style={{ animationDuration: '3s', animationDelay: `${i * 0.1}s` }}
          >
            <div className="absolute inset-0 flex">
              <div className="w-1/4 h-full bg-black"></div>
              <div className="w-1/4 h-full bg-gray-700"></div>
              <div className="w-1/4 h-full bg-white"></div>
              <div className="w-1/4 h-full bg-yellow-400"></div>
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={() => setIsAnimating(!isAnimating)}
        className={`px-4 py-2 rounded-lg font-medium transition-all ${
          isAnimating ? 'bg-yellow-500 text-black' : 'bg-white/10 text-gray-300'
        }`}
      >
        {isAnimating ? 'Stop Movement' : 'Trigger Motion'}
      </button>
      <p className="text-gray-400 text-center text-sm max-w-md">
        👁️ Stare at the circles. Even when still, the specific color arrangement creates an illusion of rotation!
      </p>
    </div>
  )
}

// Café Wall Illusion
function CafeWall() {
  const [showGrid, setShowGrid] = useState(false)
  const rows = 10

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative bg-gray-400 p-2">
        {showGrid && (
          <div className="absolute inset-0 z-10 pointer-events-none">
            {Array.from({ length: rows + 1 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-full h-px bg-green-500"
                style={{ top: `${(i / rows) * 100}%` }}
              />
            ))}
          </div>
        )}
        <div className="space-y-0">
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <div key={rowIndex} className="flex" style={{ marginLeft: rowIndex % 2 === 0 ? '0' : '20px' }}>
              {Array.from({ length: 8 }).map((_, colIndex) => (
                <div
                  key={colIndex}
                  className={`w-10 h-6 ${colIndex % 2 === 0 ? 'bg-black' : 'bg-white'}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        onClick={() => setShowGrid(!showGrid)}
        className={`px-4 py-2 rounded-lg font-medium transition-all ${
          showGrid ? 'bg-green-500 text-white' : 'bg-white/10 text-gray-300'
        }`}
      >
        {showGrid ? 'Hide Guide Lines' : 'Show Guide Lines'}
      </button>
      <p className="text-gray-400 text-center text-sm max-w-md">
        The horizontal lines appear to slant, but they're actually perfectly parallel!
        Click to reveal the guide lines.
      </p>
    </div>
  )
}

// Checker Shadow Illusion
function CheckerShadow() {
  const [showConnection, setShowConnection] = useState(false)

  return (
    <div className="flex flex-col items-center gap-6">
      <svg width="350" height="250" viewBox="0 0 350 250">
        {/* Ground plane */}
        <polygon points="0,250 175,100 350,250" fill="#4a4a4a" />
        
        {/* Checkerboard */}
        {Array.from({ length: 4 }).map((_, row) =>
          Array.from({ length: 8 }).map((_, col) => {
            const isLight = (row + col) % 2 === 0
            const x = 50 + col * 32 + row * 16
            const y = 50 + row * 25
            const isInShadow = col >= 4
            return (
              <rect
                key={`${row}-${col}`}
                x={x}
                y={y}
                width="32"
                height="25"
                fill={isLight ? (isInShadow ? '#7a7a7a' : '#b0b0b0') : '#3a3a3a'}
                stroke="#2a2a2a"
                strokeWidth="1"
              />
            )
          })
        )}
        
        {/* Cylinder casting shadow */}
        <ellipse cx="200" cy="120" rx="30" ry="60" fill="#666" />
        <ellipse cx="200" cy="60" rx="30" ry="10" fill="#888" />
        
        {/* Cylinder shadow on board */}
        <ellipse cx="170" cy="150" rx="40" ry="15" fill="rgba(0,0,0,0.4)" />
        
        {/* Squares A and B labels */}
        <text x="90" y="115" fill="white" fontSize="14" fontWeight="bold">A</text>
        <text x="230" y="165" fill="white" fontSize="14" fontWeight="bold">B</text>
        
        {/* Connection line when revealed */}
        {showConnection && (
          <>
            <rect x="80" y="100" width="32" height="25" fill="none" stroke="#10b981" strokeWidth="3" />
            <rect x="220" y="150" width="32" height="25" fill="none" stroke="#10b981" strokeWidth="3" />
            <line x1="96" y1="125" x2="236" y2="175" stroke="#10b981" strokeWidth="2" strokeDasharray="5,5" />
          </>
        )}
      </svg>
      <button
        onClick={() => setShowConnection(!showConnection)}
        className={`px-4 py-2 rounded-lg font-medium transition-all ${
          showConnection ? 'bg-green-500 text-white' : 'bg-white/10 text-gray-300'
        }`}
      >
        {showConnection ? 'Hide Connection' : 'Connect A & B'}
      </button>
      <p className="text-gray-400 text-center text-sm max-w-md">
        Square A and Square B are actually the same shade of gray! The shadow from the cylinder tricks your brain.
      </p>
    </div>
  )
}

// Afterimage Illusion
function Afterimage() {
  const [isStaring, setIsStaring] = useState(false)
  const [showAfterimage, setShowAfterimage] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const startStaring = () => {
    setIsStaring(true)
    setShowAfterimage(false)
    timerRef.current = setTimeout(() => {
      setIsStaring(false)
      setShowAfterimage(true)
    }, 5000)
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative w-64 h-64 flex items-center justify-center">
        {isStaring ? (
          <div className="w-48 h-48 rounded-full bg-gradient-to-br from-red-500 via-green-500 to-blue-500 animate-pulse flex items-center justify-center">
            <div className="w-8 h-8 bg-white rounded-full animate-ping" />
          </div>
        ) : showAfterimage ? (
          <div className="w-48 h-44 bg-white rounded-lg flex items-center justify-center">
            <span className="text-6xl font-bold text-gray-400">AFTER</span>
          </div>
        ) : (
          <div className="w-48 h-48 rounded-full border-4 border-dashed border-purple-500/50 flex items-center justify-center">
            <span className="text-gray-400 text-center px-4">Click the button to start</span>
          </div>
        )}
      </div>
      
      {isStaring && (
        <p className="text-yellow-400 animate-pulse font-semibold">
          Stare at the center for 5 seconds...
        </p>
      )}
      
      {showAfterimage && (
        <p className="text-green-400">
          ✨ Look at the white area! Do you see the complementary colors?
        </p>
      )}
      
      <button
        onClick={startStaring}
        disabled={isStaring}
        className={`px-4 py-2 rounded-lg font-medium transition-all ${
          isStaring
            ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
            : 'bg-purple-500 text-white hover:bg-purple-600'
        }`}
      >
        {isStaring ? 'Staring...' : showAfterimage ? 'Try Again' : 'Start Illusion'}
      </button>
      <p className="text-gray-400 text-center text-sm max-w-md">
        Stare at the colored circle, then look at the white area. Your eyes will show complementary colors!
      </p>
    </div>
  )
}

// Spinning Dancer Illusion
function SpinningDancer() {
  const [direction, setDirection] = useState<'clockwise' | 'counterclockwise'>('clockwise')
  const [frame, setFrame] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame((prev) => (prev + 1) % 8)
    }, 150)
    return () => clearInterval(interval)
  }, [])

  const dancers = [
    '🚶‍♀️', '💃', '🚶‍♀️', '💃', '🚶‍♀️', '💃', '🚶‍♀️', '💃'
  ]

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative w-64 h-64 flex items-center justify-center">
        <div className={`text-9xl transition-transform duration-300 ${
          direction === 'clockwise' ? 'rotate-0' : 'rotate-180'
        }`}>
          {dancers[frame]}
        </div>
      </div>
      <div className="flex gap-4">
        <button
          onClick={() => setDirection('clockwise')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            direction === 'clockwise' ? 'bg-pink-500 text-white' : 'bg-white/10 text-gray-300'
          }`}
        >
          Clockwise
        </button>
        <button
          onClick={() => setDirection('counterclockwise')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            direction === 'counterclockwise' ? 'bg-pink-500 text-white' : 'bg-white/10 text-gray-300'
          }`}
        >
          Counter-clockwise
        </button>
      </div>
      <p className="text-gray-400 text-center text-sm max-w-md">
        This is a simplified version of the famous "Spinning Dancer" illusion. The ambiguous silhouette can appear to spin in either direction!
      </p>
    </div>
  )
}

// Kanizsa Triangle
function KanizsaTriangle() {
  const [showOutline, setShowOutline] = useState(false)

  return (
    <div className="flex flex-col items-center gap-6">
      <svg width="300" height="300" viewBox="0 0 300 300">
        {/* Pac-man circles creating the illusion */}
        <circle cx="150" cy="50" r="35" fill="white" />
        <circle cx="75" cy="220" r="35" fill="white" />
        <circle cx="225" cy="220" r="35" fill="white" />
        
        {/* Black wedge cuts */}
        <path d="M150,50 L150,15 A35,35 0 0,1 180,70 Z" fill="black" />
        <path d="M150,50 L120,70 A35,35 0 0,1 150,15 Z" fill="black" />
        
        <path d="M75,220 L90,195 A35,35 0 0,1 60,195 Z" fill="black" />
        <path d="M75,220 L60,195 A35,35 0 0,1 90,195 Z" fill="black" />
        
        <path d="M225,220 L240,195 A35,35 0 0,1 210,195 Z" fill="black" />
        <path d="M225,220 L210,195 A35,35 0 0,1 240,195 Z" fill="black" />
        
        {/* Illusory triangle outline */}
        {showOutline && (
          <>
            <polygon
              points="150,75 87,205 213,205"
              fill="none"
              stroke="#10b981"
              strokeWidth="3"
              strokeDasharray="8,4"
            />
            <circle cx="150" cy="50" r="35" fill="none" stroke="#10b981" strokeWidth="2" />
            <circle cx="75" cy="220" r="35" fill="none" stroke="#10b981" strokeWidth="2" />
            <circle cx="225" cy="220" r="35" fill="none" stroke="#10b981" strokeWidth="2" />
          </>
        )}
      </svg>
      <button
        onClick={() => setShowOutline(!showOutline)}
        className={`px-4 py-2 rounded-lg font-medium transition-all ${
          showOutline ? 'bg-green-500 text-white' : 'bg-white/10 text-gray-300'
        }`}
      >
        {showOutline ? 'Hide Outline' : 'Reveal Triangle'}
      </button>
      <p className="text-gray-400 text-center text-sm max-w-md">
        Do you see a white triangle pointing upward? It doesn't actually exist! Your brain fills in the gaps between the shapes.
      </p>
    </div>
  )
}

// Zöllner Illusion
function ZollnerIllusion() {
  const [removeLines, setRemoveLines] = useState(false)

  return (
    <div className="flex flex-col items-center gap-6">
      <svg width="300" height="300" viewBox="0 0 300 300">
        {/* Main parallel lines */}
        <line x1="30" y1="75" x2="270" y2="75" stroke="white" strokeWidth="4" />
        <line x1="30" y1="150" x2="270" y2="150" stroke="white" strokeWidth="4" />
        <line x1="30" y1="225" x2="270" y2="225" stroke="white" strokeWidth="4" />
        
        {/* Diagonal hatching lines */}
        {!removeLines && (
          <g>
            {Array.from({ length: 25 }).map((_, i) => {
              const x = 30 + i * 10
              return (
                <g key={i}>
                  <line x1={x} y1="60" x2={x - 10} y2="90" stroke="#f59e0b" strokeWidth="2" />
                  <line x1={x} y1="135" x2={x + 10} y2="165" stroke="#f59e0b" strokeWidth="2" />
                  <line x1={x} y1="210" x2={x - 10} y2="240" stroke="#f59e0b" strokeWidth="2" />
                </g>
              )
            })}
          </g>
        )}
      </svg>
      <button
        onClick={() => setRemoveLines(!removeLines)}
        className={`px-4 py-2 rounded-lg font-medium transition-all ${
          removeLines ? 'bg-orange-500 text-white' : 'bg-white/10 text-gray-300'
        }`}
      >
        {removeLines ? 'Show Hatching' : 'Remove Hatching'}
      </button>
      <p className="text-gray-400 text-center text-sm max-w-md">
        The three horizontal lines are perfectly parallel, but the diagonal hatching makes them appear to converge or diverge!
      </p>
    </div>
  )
}

// Moving Ball Illusion
function MovingBall() {
  const [isMoving, setIsMoving] = useState(false)

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative w-72 h-48 bg-gray-800 rounded-xl overflow-hidden">
        {/* Track lines */}
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-600 transform -translate-y-1/2" />
        
        {/* Ball */}
        <div 
          className={`absolute top-1/2 w-12 h-12 bg-gradient-to-br from-red-400 to-red-600 rounded-full shadow-lg transform -translate-y-1/2 ${
            isMoving ? 'animate-bounce-horizontal' : ''
          }`}
          style={{
            left: isMoving ? undefined : '50%',
            transform: isMoving ? 'translateY(-50%)' : 'translate(-50%, -50%)',
            animation: isMoving ? 'bounceHorizontal 1s ease-in-out infinite' : 'none'
          }}
        />
        
        {/* Trail effect */}
        {isMoving && (
          <>
            <div className="absolute top-1/2 w-8 h-8 bg-red-400/30 rounded-full transform -translate-y-1/2 animate-pulse" style={{ left: '25%' }} />
            <div className="absolute top-1/2 w-8 h-8 bg-red-400/30 rounded-full transform -translate-y-1/2 animate-pulse" style={{ left: '75%' }} />
          </>
        )}
      </div>
      <button
        onClick={() => setIsMoving(!isMoving)}
        className={`px-4 py-2 rounded-lg font-medium transition-all ${
          isMoving ? 'bg-red-500 text-white' : 'bg-white/10 text-gray-300'
        }`}
      >
        {isMoving ? 'Stop Ball' : 'Start Moving'}
      </button>
      <p className="text-gray-400 text-center text-sm max-w-md">
        When the ball moves quickly, do you see motion blur or afterimages? Your visual system struggles to track fast movement!
      </p>
      <style>{`
        @keyframes bounceHorizontal {
          0%, 100% { left: 10%; }
          50% { left: 80%; }
        }
      `}</style>
    </div>
  )
}

// Poggendorff Illusion
function PoggendorffIllusion() {
  const [showGuide, setShowGuide] = useState(false)

  return (
    <div className="flex flex-col items-center gap-6">
      <svg width="300" height="200" viewBox="0 0 300 200">
        {/* Background rectangle */}
        <rect x="50" y="30" width="200" height="140" fill="#4a5568" />
        
        {/* Diagonal lines */}
        <line x1="30" y1="160" x2="150" y2="60" stroke="#f59e0b" strokeWidth="6" />
        <line x1="150" y1="60" x2="270" y2="160" stroke="#f59e0b" strokeWidth="6" />
        
        {/* Rectangle outline on top */}
        <rect x="50" y="30" width="200" height="140" fill="none" stroke="white" strokeWidth="4" />
        
        {/* Guide lines when shown */}
        {showGuide && (
          <>
            <line x1="30" y1="160" x2="150" y2="60" stroke="#10b981" strokeWidth="2" strokeDasharray="5,5" />
            <line x1="150" y1="60" x2="270" y2="160" stroke="#10b981" strokeWidth="2" strokeDasharray="5,5" />
            <circle cx="150" cy="60" r="8" fill="#10b981" />
            <circle cx="110" cy="100" r="5" fill="#10b981" />
            <circle cx="190" cy="100" r="5" fill="#10b981" />
          </>
        )}
      </svg>
      <button
        onClick={() => setShowGuide(!showGuide)}
        className={`px-4 py-2 rounded-lg font-medium transition-all ${
          showGuide ? 'bg-green-500 text-white' : 'bg-white/10 text-gray-300'
        }`}
      >
        {showGuide ? 'Hide Guide' : 'Show Alignment'}
      </button>
      <p className="text-gray-400 text-center text-sm max-w-md">
        Do the two yellow lines look misaligned? They're actually perfectly collinear! The gray rectangle disrupts your perception of the alignment.
      </p>
    </div>
  )
}

// Create illusions array
const illusions: Illusion[] = [
  {
    id: 1,
    name: 'Hermann Grid',
    description: 'Stare at the grid and notice the ghostly gray dots that appear at the intersections.',
    explanation: 'The Hermann Grid illusion occurs due to lateral inhibition in our retinal cells. When you look at an intersection, the inhibitory signals from surrounding cells cancel out, making the intersection appear darker. However, when you look directly at an intersection, the inhibition pattern changes, making the gray dots disappear. This demonstrates how our visual system processes contrast and edges.',
    category: 'Physiological Illusion',
    component: <HermannGrid />
  },
  {
    id: 2,
    name: 'Müller-Lyer',
    description: 'Compare the two lines with different arrow orientations.',
    explanation: 'The Müller-Lyer illusion exploits our brain\'s interpretation of depth and perspective. Lines with outward-pointing arrows resemble the inside corner of a room (closer), while lines with inward-pointing arrows resemble an outside corner (farther away). Our brain compensates for this perceived depth difference, making one line appear longer than the other, even though they are identical in length.',
    category: 'Geometric Illusion',
    component: <MullerLyre />
  },
  {
    id: 3,
    name: 'Rotating Snakes',
    description: 'Observe the circles and their apparent rotation, even when stationary.',
    explanation: 'The "Rotating Snakes" illusion, created by Akiyoshi Kitaoka, works through a phenomenon called "peripheral drift." The specific arrangement of black, white, and colored sections creates microsaccadic eye movements that the brain interprets as motion. The illusion is strongest in peripheral vision and varies in strength based on the specific color combinations used.',
    category: 'Motion Illusion',
    component: <RotatingSnakes />
  },
  {
    id: 4,
    name: 'Café Wall',
    description: 'Look at the horizontal lines between the black and white tiles.',
    explanation: 'The Café Wall illusion occurs because of the way our visual system processes luminance gradients. The offset between rows creates thin wedge-shaped luminance gradients along the horizontal mortar lines. Our edge-detection neurons respond to these gradients, creating a perceived tilt. The illusion is enhanced by the contrast between adjacent black and white tiles.',
    category: 'Geometric Illusion',
    component: <CafeWall />
  },
  {
    id: 5,
    name: 'Checker Shadow',
    description: 'Compare squares A and B - they appear different but are actually the same shade.',
    explanation: 'This illusion, created by Edward Adelson, demonstrates how our brain interprets shadows and lighting. Square B is in shadow, so our brain "knows" it should be lighter than it appears and compensates accordingly. Meanwhile, square A appears darker because it\'s surrounded by lighter squares. Our visual system prioritizes understanding the 3D scene over accurately perceiving absolute brightness.',
    category: 'Brightness Illusion',
    component: <CheckerShadow />
  },
  {
    id: 6,
    name: 'Afterimage',
    description: 'Stare at the colored target, then look at the white area.',
    explanation: 'Afterimages occur due to the fatigue of photoreceptor cells (cones) in your retina. When you stare at a color, those specific cones become less responsive. When you then look at a white surface (which contains all colors), the fatigued cones respond less, while the fresh cones respond normally, creating the complementary color effect. This is called a "negative afterimage."',
    category: 'Physiological Illusion',
    component: <Afterimage />
  },
  {
    id: 7,
    name: 'Spinning Dancer',
    description: 'Which direction does the figure appear to spin?',
    explanation: 'The Spinning Dancer illusion exploits our brain\'s need to interpret ambiguous 2D images as 3D objects. Without depth cues, the brain can interpret the silhouette as either spinning clockwise or counterclockwise. The direction you see first may depend on which foot you perceive as closer to you. This illusion has been studied to understand how the brain resolves perceptual ambiguity.',
    category: 'Ambiguous Illusion',
    component: <SpinningDancer />
  },
  {
    id: 8,
    name: 'Kanizsa Triangle',
    description: 'Do you see a bright white triangle that isn\'t actually drawn?',
    explanation: 'The Kanizsa Triangle demonstrates "illusory contours" - our brain\'s tendency to perceive complete shapes even when they\'re not fully drawn. The pac-man shapes and angles suggest the presence of a triangle, and your visual system fills in the missing edges. This illustrates the Gestalt principle of "closure" and shows how our brain actively constructs visual reality.',
    category: 'Illusory Contours',
    component: <KanizsaTriangle />
  },
  {
    id: 9,
    name: 'Zöllner Illusion',
    description: 'Watch how the diagonal lines affect your perception of the parallel lines.',
    explanation: 'The Zöllner illusion occurs because the short diagonal lines create an illusion of depth. Where the diagonals are oriented one way, that part of the line appears to recede; where they\'re oriented the other way, that part appears to come forward. This creates an apparent tilt in what are actually perfectly parallel horizontal lines.',
    category: 'Geometric Illusion',
    component: <ZollnerIllusion />
  },
  {
    id: 10,
    name: 'Poggendorff',
    description: 'Do the diagonal lines appear to be misaligned?',
    explanation: 'The Poggendorff illusion demonstrates how our visual system processes angles and alignments across obstacles. When a line is partially obscured by a rectangle, our brain struggles to accurately extrapolate the line\'s path. We tend to misjudge the angle, making the lines appear misaligned when they\'re actually collinear. This relates to how we perceive angles and distances.',
    category: 'Geometric Illusion',
    component: <PoggendorffIllusion />
  },
  {
    id: 11,
    name: 'Moving Ball',
    description: 'Watch the ball move and observe the perceived motion effects.',
    explanation: 'Motion illusions like this one demonstrate the persistence of vision and how our visual system processes movement. When objects move quickly, our brain continues to process their previous position briefly, creating motion blur or afterimage effects. This is related to how film and animation create the illusion of continuous motion from still frames.',
    category: 'Motion Illusion',
    component: <MovingBall />
  }
]

export default App