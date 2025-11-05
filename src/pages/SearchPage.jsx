import React, { useState, useEffect, useRef } from 'react'
import { 
  Search as SearchIcon, 
  TrendingUp, 
  TrendingDown, 
  Activity,
  Brain,
  Target,
  CheckCircle,
  BarChart3,
  Users,
  Zap,
  Clock
} from 'lucide-react'
import { 
  INDIAN_STOCKS, 
  TICKER_STOCKS, 
  MARKET_OVERVIEW, 
  AI_MODEL_STATS, 
  PLATFORM_STATS 
} from '../data/mockData'
import Squares from '../components/Squares'
import DecryptedText from '../components/DecryptedText'
import { ParticleCard } from '../components/MagicBento'
import LogoLoop from '../components/LogoLoop'

function useOutsideAlerter(ref, callback) {
  useEffect(() => {
    function handleClickOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        callback()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [ref, callback])
}

function SearchComponent({ onStockSelect }) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const searchRef = useRef(null)

  useOutsideAlerter(searchRef, () => setSuggestions([]))

  const handleInputChange = (e) => {
    const value = e.target.value
    setQuery(value)

    if (value.length > 0) {
      const filteredStocks = INDIAN_STOCKS.filter(
        (stock) =>
          stock.symbol.toLowerCase().startsWith(value.toLowerCase()) ||
          stock.name.toLowerCase().includes(value.toLowerCase())
      )
      setSuggestions(filteredStocks.slice(0, 5))
    } else {
      setSuggestions([])
    }
  }

  const handleSuggestionClick = (stock) => {
    setQuery(stock.symbol)
    setSuggestions([])
    onStockSelect(stock.symbol)
  }

  return (
    <div className="w-full max-w-lg relative" ref={searchRef}>
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder="Search for a stock (e.g., RELIANCE)"
          className="w-full pl-12 pr-4 py-4 text-lg bg-slate-800 text-white border-2 border-slate-700 rounded-full shadow-lg outline-none focus:border-purple-500 transition-all placeholder:text-slate-500"
        />
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-500" />
      </div>

      {suggestions.length > 0 && (
        <ul className="absolute z-10 w-full mt-2 bg-slate-800 border border-slate-700 rounded-lg shadow-xl overflow-hidden">
          {suggestions.map((stock) => (
            <li
              key={stock.symbol}
              onClick={() => handleSuggestionClick(stock)}
              className="px-6 py-4 cursor-pointer hover:bg-slate-700 transition-colors"
            >
              <span className="font-bold text-white">{stock.symbol}</span>
              <span className="ml-2 text-slate-400">{stock.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function SearchPage({ onStockSelect }) {
  return (
    <>
      <style>
        {`
          .card--border-glow {
            position: relative;
            --glow-x: 50%;
            --glow-y: 50%;
            --glow-intensity: 0;
            --glow-radius: 300px;
          }
          
          .card--border-glow::after {
            content: '';
            position: absolute;
            inset: 0;
            padding: 6px;
            background: radial-gradient(var(--glow-radius) circle at var(--glow-x) var(--glow-y),
                rgba(168, 85, 247, calc(var(--glow-intensity) * 0.8)) 0%,
                rgba(168, 85, 247, calc(var(--glow-intensity) * 0.4)) 30%,
                transparent 60%);
            border-radius: inherit;
            mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            mask-composite: subtract;
            -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor;
            pointer-events: none;
            transition: opacity 0.3s ease;
            z-index: 1;
          }
          
          .card--border-glow:hover::after {
            opacity: 1;
          }
          
          .card--border-glow:hover {
            box-shadow: 0 4px 20px rgba(46, 24, 78, 0.4), 0 0 30px rgba(168, 85, 247, 0.2);
          }
        `}
      </style>
      <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center bg-slate-900 relative overflow-hidden">
        {/* Squares Background */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          <Squares 
            direction="up"
            speed={0.2}
            borderColor="#a855f7"
            squareSize={40}
            hoverFillColor="#7e22ce"
            disableHover={true}
          />
        </div>
        
        {/* Content */}
        <div className="relative z-10 flex flex-col items-center gap-8 mt-12">
          <ParticleCard 
            className="px-12 py-8 shadow-2xl rounded-3xl border border-slate-700 card--border-glow"
            style={{
              backgroundColor: '#060010',
              borderColor: '#392e4e'
            }}
            disableAnimations={false}
            particleCount={12}
            glowColor="168, 85, 247"
            enableTilt={false}
            clickEffect={true}
            enableMagnetism={false}
          >
            <h1 className="text-6xl font-bold mb-2 text-white">
              <DecryptedText
                text="PredictoStock"
                speed={50}
                maxIterations={15}
                sequential={true}
                revealDirection="center"
                animateOn="view"
                className="text-white"
                encryptedClassName="text-purple-400"
              />
            </h1>
            <p className="text-xl text-slate-400 text-center">
              <DecryptedText
                text="AI-Powered Predictions for the Indian Stock Market"
                speed={30}
                maxIterations={10}
                sequential={true}
                revealDirection="start"
                animateOn="view"
                className="text-slate-400"
                encryptedClassName="text-slate-600"
              />
            </p>
          </ParticleCard>
          
          <SearchComponent onStockSelect={onStockSelect} />

          {/* Stock Ticker */}
          <div className="w-[80%] mx-auto mt-8">
            <LogoLoop
              logos={TICKER_STOCKS.map((stock) => {
                const isIncrease = stock.prediction === 'Increase'
                return {
                  node: (
                    <div
                      onClick={() => onStockSelect(stock.symbol)}
                      className="bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 w-[280px] cursor-pointer hover:bg-slate-700/80 transition-all"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-white font-bold text-2xl">{stock.symbol}</h3>
                        {isIncrease ? (
                          <TrendingUp className="w-7 h-7 text-green-500" />
                        ) : (
                          <TrendingDown className="w-7 h-7 text-red-500" />
                        )}
                      </div>
                      <p className="text-slate-300 text-base mb-2">{stock.currentPrice}</p>
                      <p className={`text-base font-semibold ${isIncrease ? 'text-green-500' : 'text-red-500'}`}>
                        {stock.change}
                      </p>
                    </div>
                  ),
                  ariaLabel: stock.symbol
                }
              })}
              speed={30}
              direction="left"
              pauseOnHover={true}
              fadeOut={true}
              fadeOutColor="rgb(15, 23, 42)"
              logoHeight={160}
              gap={20}
              ariaLabel="Live stock market predictions"
            />
          </div>

          {/* Market Overview Section */}
          <div className="w-full max-w-6xl mx-auto mt-12">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">Market Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* NIFTY 50 */}
              <ParticleCard 
                className="rounded-xl p-6 border border-slate-700 card--border-glow"
                style={{ backgroundColor: '#060010', borderColor: '#392e4e' }}
                disableAnimations={false}
                particleCount={8}
                glowColor="168, 85, 247"
                enableTilt={false}
                clickEffect={true}
                enableMagnetism={false}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-slate-400 text-sm font-medium">{MARKET_OVERVIEW.nifty50.name}</h3>
                  <BarChart3 className="w-5 h-5 text-purple-400" />
                </div>
                <p className="text-2xl font-bold text-white mb-1">{MARKET_OVERVIEW.nifty50.value}</p>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-green-500 font-semibold">{MARKET_OVERVIEW.nifty50.change}</span>
                  <span className="text-green-500 text-sm">({MARKET_OVERVIEW.nifty50.changePercent})</span>
                </div>
              </ParticleCard>

              {/* SENSEX */}
              <ParticleCard 
                className="rounded-xl p-6 border border-slate-700 card--border-glow"
                style={{ backgroundColor: '#060010', borderColor: '#392e4e' }}
                disableAnimations={false}
                particleCount={8}
                glowColor="168, 85, 247"
                enableTilt={false}
                clickEffect={true}
                enableMagnetism={false}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-slate-400 text-sm font-medium">{MARKET_OVERVIEW.sensex.name}</h3>
                  <BarChart3 className="w-5 h-5 text-purple-400" />
                </div>
                <p className="text-2xl font-bold text-white mb-1">{MARKET_OVERVIEW.sensex.value}</p>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-green-500 font-semibold">{MARKET_OVERVIEW.sensex.change}</span>
                  <span className="text-green-500 text-sm">({MARKET_OVERVIEW.sensex.changePercent})</span>
                </div>
              </ParticleCard>

              {/* Market Status */}
              <ParticleCard 
                className="rounded-xl p-6 border border-slate-700 card--border-glow"
                style={{ backgroundColor: '#060010', borderColor: '#392e4e' }}
                disableAnimations={false}
                particleCount={8}
                glowColor="168, 85, 247"
                enableTilt={false}
                clickEffect={true}
                enableMagnetism={false}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-slate-400 text-sm font-medium">Market Status</h3>
                  <Activity className="w-5 h-5 text-purple-400" />
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <p className="text-2xl font-bold text-white">{MARKET_OVERVIEW.marketStatus}</p>
                </div>
                <p className="text-xs text-slate-500">{MARKET_OVERVIEW.lastUpdated}</p>
              </ParticleCard>

              {/* Market Sentiment */}
              <ParticleCard 
                className="rounded-xl p-6 border border-slate-700 card--border-glow"
                style={{ backgroundColor: '#060010', borderColor: '#392e4e' }}
                disableAnimations={false}
                particleCount={8}
                glowColor="168, 85, 247"
                enableTilt={false}
                clickEffect={true}
                enableMagnetism={false}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-slate-400 text-sm font-medium">Market Sentiment</h3>
                  <Zap className="w-5 h-5 text-purple-400" />
                </div>
                <p className="text-2xl font-bold text-green-400 mb-1">{MARKET_OVERVIEW.sentiment}</p>
                <p className="text-xs text-slate-500">Based on market trends</p>
              </ParticleCard>
            </div>
          </div>

          {/* AI Model Stats Section */}
          <div className="w-full max-w-6xl mx-auto mt-12">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">AI Prediction Engine</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Model Accuracy */}
              <ParticleCard 
                className="rounded-xl p-6 border border-purple-500/50 card--border-glow"
                style={{ 
                  background: 'linear-gradient(to bottom right, rgba(168, 85, 247, 0.2), rgba(126, 34, 206, 0.2))',
                  backgroundColor: '#060010', 
                  borderColor: 'rgba(168, 85, 247, 0.5)' 
                }}
                disableAnimations={false}
                particleCount={8}
                glowColor="168, 85, 247"
                enableTilt={false}
                clickEffect={true}
                enableMagnetism={false}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-purple-300 text-sm font-medium">Accuracy</h3>
                  <Target className="w-5 h-5 text-purple-400" />
                </div>
                <p className="text-3xl font-bold text-white mb-1">{AI_MODEL_STATS.modelAccuracy}</p>
                <p className="text-xs text-purple-300">Overall model accuracy</p>
              </ParticleCard>

              {/* Successful Predictions */}
              <ParticleCard 
                className="rounded-xl p-6 border border-green-500/50 card--border-glow"
                style={{ 
                  background: 'linear-gradient(to bottom right, rgba(34, 197, 94, 0.2), rgba(21, 128, 61, 0.2))',
                  backgroundColor: '#060010', 
                  borderColor: 'rgba(34, 197, 94, 0.5)' 
                }}
                disableAnimations={false}
                particleCount={8}
                glowColor="34, 197, 94"
                enableTilt={false}
                clickEffect={true}
                enableMagnetism={false}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-green-300 text-sm font-medium">Successful</h3>
                  <CheckCircle className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-3xl font-bold text-white mb-1">{AI_MODEL_STATS.successfulPredictions.toLocaleString()}</p>
                <p className="text-xs text-green-300">Correct predictions</p>
              </ParticleCard>

              {/* Total, Confidence, Trend - keeping simple for performance */}
              <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-purple-500 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-slate-400 text-sm font-medium">Total</h3>
                  <BarChart3 className="w-5 h-5 text-purple-400" />
                </div>
                <p className="text-3xl font-bold text-white mb-1">{AI_MODEL_STATS.totalPredictions.toLocaleString()}</p>
                <p className="text-xs text-slate-500">Predictions made</p>
              </div>

              <div className="bg-gradient-to-br from-blue-500/20 to-blue-700/20 backdrop-blur-sm border border-blue-500/50 rounded-xl p-6 hover:border-blue-400 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-blue-300 text-sm font-medium">Confidence</h3>
                  <Brain className="w-5 h-5 text-blue-400" />
                </div>
                <p className="text-3xl font-bold text-white mb-1">{AI_MODEL_STATS.confidenceLevel}</p>
                <p className="text-xs text-blue-300">AI confidence level</p>
              </div>

              <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-purple-500 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-slate-400 text-sm font-medium">Trend</h3>
                  <TrendingUp className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-3xl font-bold text-green-400 mb-1">{AI_MODEL_STATS.accuracyTrend}</p>
                <p className="text-xs text-slate-500">Accuracy improvement</p>
              </div>
            </div>
          </div>

          {/* Platform Stats Section */}
          <div className="w-full max-w-6xl mx-auto mt-12">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">Platform Statistics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-purple-500 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-slate-400 text-sm font-medium">Stocks Tracked</h3>
                  <BarChart3 className="w-5 h-5 text-purple-400" />
                </div>
                <p className="text-3xl font-bold text-white mb-1">{PLATFORM_STATS.totalStocksTracked}</p>
                <p className="text-xs text-slate-500">Active stocks monitored</p>
              </div>

              <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-purple-500 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-slate-400 text-sm font-medium">Avg Accuracy</h3>
                  <Target className="w-5 h-5 text-purple-400" />
                </div>
                <p className="text-3xl font-bold text-white mb-1">{PLATFORM_STATS.averagePredictionAccuracy}</p>
                <p className="text-xs text-slate-500">Platform average</p>
              </div>

              <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-purple-500 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-slate-400 text-sm font-medium">Today</h3>
                  <Clock className="w-5 h-5 text-purple-400" />
                </div>
                <p className="text-3xl font-bold text-white mb-1">{PLATFORM_STATS.predictionsToday}</p>
                <p className="text-xs text-slate-500">Predictions today</p>
              </div>

              <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-purple-500 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-slate-400 text-sm font-medium">Volatility</h3>
                  <Activity className="w-5 h-5 text-purple-400" />
                </div>
                <p className="text-3xl font-bold text-yellow-400 mb-1">{PLATFORM_STATS.marketVolatility}</p>
                <p className="text-xs text-slate-500">Current market state</p>
              </div>

              <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-purple-500 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-slate-400 text-sm font-medium">Active Users</h3>
                  <Users className="w-5 h-5 text-purple-400" />
                </div>
                <p className="text-3xl font-bold text-white mb-1">{PLATFORM_STATS.activeUsers}</p>
                <p className="text-xs text-slate-500">Using platform now</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default SearchPage
