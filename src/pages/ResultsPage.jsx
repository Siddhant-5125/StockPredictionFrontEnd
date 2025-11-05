import React, { useState, useEffect } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
import {
  ArrowLeft,
  ArrowUpCircle,
  ArrowDownCircle,
  TrendingUp,
  TrendingDown,
  DollarSign,
  BarChart2,
  Package,
  Loader2,
  Newspaper,
  ExternalLink,
  FileText
} from 'lucide-react'
import { MOCK_DATA, NEWS_ANNOUNCEMENTS } from '../data/mockData'
import Squares from '../components/Squares'
import MagicBento, { ParticleCard } from '../components/MagicBento'
import { fetchYahooFinanceData, generateFallbackData } from '../api/yahooFinance'

function ResultsPage({ stockData, onBack }) {
  const [graphData, setGraphData] = useState([])
  const [loadingGraph, setLoadingGraph] = useState(true)
  const [currentPrice, setCurrentPrice] = useState('N/A')

  // Fetch graph data when component mounts
  useEffect(() => {
    const fetchGraphData = async () => {
      if (!stockData?.yahooSymbol) {
        console.warn('⚠️ No Yahoo symbol provided')
        setLoadingGraph(false)
        return
      }

      // Skip if yahooSymbol is invalid
      if (stockData.yahooSymbol === 'N/A' || stockData.yahooSymbol === 'UNKNOWN.NS') {
        console.warn('⚠️ Invalid Yahoo symbol:', stockData.yahooSymbol)
        setLoadingGraph(false)
        return
      }

      setLoadingGraph(true)
      console.log('📊 Fetching graph data for:', stockData.yahooSymbol)

      try {
        const data = await fetchYahooFinanceData(stockData.yahooSymbol, 7)
        console.log('📈 Fetched data points:', data.length)
        
        if (data.length > 0) {
          setGraphData(data)
          // Extract the latest price (last data point)
          const latestPrice = data[data.length - 1].price
          setCurrentPrice(`₹${latestPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`)
          console.log('✅ Graph data set successfully:', data.length, 'points', '| Latest price:', latestPrice)
        } else {
          console.warn('⚠️ No data returned from Yahoo Finance')
          // Try to use fallback data with a default price
          const fallbackData = generateFallbackData(1000, 7) // Use 1000 as base
          setGraphData(fallbackData)
          if (fallbackData.length > 0) {
            const latestPrice = fallbackData[fallbackData.length - 1].price
            setCurrentPrice(`₹${latestPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`)
          }
        }
      } catch (error) {
        console.error('❌ Error fetching graph data:', error)
        // Use fallback data with default price
        const fallbackData = generateFallbackData(1000, 7)
        setGraphData(fallbackData)
        if (fallbackData.length > 0) {
          const latestPrice = fallbackData[fallbackData.length - 1].price
          setCurrentPrice(`₹${latestPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`)
        }
      } finally {
        setLoadingGraph(false)
      }
    }

    fetchGraphData()
  }, [stockData?.yahooSymbol])
  // stockData now comes from the API response (transformed)
  // No need for loading or useEffect since data is already loaded

  if (!stockData) {
    return (
      <div className="flex-grow flex items-center justify-center text-center p-4">
        <p className="text-xl text-red-500">Could not load stock data.</p>
      </div>
    )
  }

  // Debug logging for stock data
  console.log('📋 Stock Data:', {
    symbol: stockData.symbol,
    yahooSymbol: stockData.yahooSymbol,
    bseCode: stockData.bseCode,
    name: stockData.name
  })

  const isIncrease = stockData.prediction === 'Increase'
  const predictionColor = isIncrease ? 'text-green-400' : 'text-red-400'
  const PredictionIcon = isIncrease ? ArrowUpCircle : ArrowDownCircle
  const lineStroke = isIncrease ? '#22c55e' : '#ef4444'

  // Create dynamic stats using currentPrice from graph data
  const displayStats = {
    ...stockData.stats,
    currentPrice: loadingGraph ? 'Loading...' : currentPrice // Override with latest price from Yahoo Finance
  }

  const statsMap = [
    { key: 'currentPrice', title: 'Current Price', icon: <DollarSign className="w-5 h-5 text-slate-400" /> },
    { key: 'confidence', title: 'Model Confidence', icon: <TrendingUp className="w-5 h-5 text-slate-400" /> },
    { key: 'sentiment', title: 'News Sentiment', icon: <Newspaper className="w-5 h-5 text-slate-400" /> },
    { key: 'signalStrength', title: 'Signal Strength', icon: <BarChart2 className="w-5 h-5 text-slate-400" /> },
    { key: 'technicalScore', title: 'Technical Score', icon: <Package className="w-5 h-5 text-slate-400" /> },
    { key: 'newsAnalyzed', title: 'News Analyzed', icon: <FileText className="w-5 h-5 text-slate-400" /> },
  ]

  const StatCard = ({ icon, title, value }) => (
    <div className="bg-slate-900 p-4 rounded-lg shadow-md border border-slate-700 flex items-center space-x-3">
      <div className="flex-shrink-0 bg-slate-800 p-2 rounded-full">{icon}</div>
      <div>
        <p className="text-sm text-slate-400">{title}</p>
        <p className="text-lg font-semibold text-white">{value}</p>
      </div>
    </div>
  )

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
                rgba(${isIncrease ? '34, 197, 94' : '239, 68, 68'}, calc(var(--glow-intensity) * 0.8)) 0%,
                rgba(${isIncrease ? '34, 197, 94' : '239, 68, 68'}, calc(var(--glow-intensity) * 0.4)) 30%,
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
            box-shadow: 0 4px 20px rgba(46, 24, 78, 0.4), 0 0 30px rgba(${isIncrease ? '34, 197, 94' : '239, 68, 68'}, 0.2);
          }
        `}
      </style>
      <div className="min-h-screen w-full relative overflow-hidden">
        {/* Squares Background - Green for Increase, Red for Decrease */}
        <div className="absolute inset-0 w-full h-full">
        <Squares 
          direction="up"
          speed={0.2}
          borderColor={isIncrease ? '#22c55e' : '#ef4444'}
          squareSize={40}
          hoverFillColor={isIncrease ? '#15803d' : '#991b1b'}
          disableHover={true}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto p-4 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <button onClick={onBack} className="flex items-center text-slate-400 hover:text-blue-400 transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Search
          </button>
          <div className="text-right">
            <h1 className="text-3xl font-bold text-white">{stockData.name}</h1>
            <p className="text-lg text-slate-400">{stockData.symbol}</p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <ParticleCard
              className="p-6 rounded-xl shadow-lg border border-slate-700 mb-6 card--border-glow"
              style={{
                backgroundColor: '#060010',
                borderColor: '#392e4e'
              }}
              disableAnimations={false}
              particleCount={10}
              glowColor={isIncrease ? '34, 197, 94' : '239, 68, 68'}
              enableTilt={false}
              clickEffect={true}
              enableMagnetism={false}
            >
              <h3 className="text-xl font-semibold text-slate-200 mb-6">AI Prediction</h3>
              
              {/* Prediction Direction */}
              <div className="flex items-center justify-center space-x-4 mb-6 pb-6 border-b border-slate-700">
                <PredictionIcon className={`w-16 h-16 ${predictionColor}`} />
                <div className="text-left">
                  <p className={`text-4xl font-bold ${predictionColor}`}>{stockData.prediction}</p>
                  <p className="text-sm text-slate-400 mt-1">Next day movement prediction</p>
                </div>
              </div>

              {/* AI Confidence */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-300 font-medium">AI Confidence</span>
                  <span className="text-white font-bold text-lg">{stockData.stats.confidence}</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2.5">
                  <div 
                    className={`h-2.5 rounded-full ${isIncrease ? 'bg-green-500' : 'bg-red-500'}`}
                    style={{ width: stockData.stats.confidence }}
                  ></div>
                </div>
              </div>

              {/* Trading Signal */}
              <div className="mt-6 p-4 bg-slate-800 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Recommended Action</p>
                    <p className="text-white font-semibold">Trading Signal</p>
                  </div>
                  <span className={`font-bold px-4 py-2 rounded-full text-base ${
                    stockData.fusedSignal === 'BUY' ? 'bg-green-500/20 text-green-400 border border-green-500/50' :
                    stockData.fusedSignal === 'SELL' ? 'bg-red-500/20 text-red-400 border border-red-500/50' :
                    'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50'
                  }`}>
                    {stockData.fusedSignal} - {stockData.fusedStrength}
                  </span>
                </div>
              </div>
            </ParticleCard>

            <h3 className="text-2xl font-semibold text-slate-200 pt-4 mb-6">Key Statistics</h3>
            <MagicBento
              cards={statsMap.map(stat => ({
                color: '#060010',
                title: displayStats[stat.key],
                description: stat.title,
                label: stat.title,
                icon: stat.icon
              }))}
              textAutoHide={false}
              enableStars={true}
              enableSpotlight={true}
              enableBorderGlow={true}
              disableAnimations={false}
              spotlightRadius={300}
              particleCount={8}
              enableTilt={true}
              glowColor={isIncrease ? '34, 197, 94' : '239, 68, 68'}
              clickEffect={true}
              enableMagnetism={true}
            />
          </div>

          {/* Right Column: Graph and News */}
          <div className="lg:col-span-2 space-y-6">
            {/* Graph Container */}
            <ParticleCard
              className="p-6 rounded-xl shadow-lg border border-slate-700 card--border-glow"
              style={{
                backgroundColor: '#060010',
                borderColor: '#392e4e'
              }}
              disableAnimations={false}
              particleCount={12}
              glowColor={isIncrease ? '34, 197, 94' : '239, 68, 68'}
              enableTilt={false}
              clickEffect={true}
              enableMagnetism={false}
            >
              <h3 className="text-2xl font-semibold text-white mb-6">7-Day Price Trend</h3>
              <div className="w-full h-80">
                {loadingGraph ? (
                  <div className="flex items-center justify-center h-full">
                    <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
                    <span className="ml-3 text-slate-400">Loading price data...</span>
                  </div>
                ) : graphData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={graphData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="date" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" domain={["dataMin - 10", "dataMax + 10"]} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(20, 30, 40, 0.9)', 
                          borderRadius: '8px', 
                          boxShadow: '0 4px 12px rgba(0,0,0,0.1)', 
                          border: '1px solid #334155' 
                        }} 
                        itemStyle={{ color: '#e2e8f0' }} 
                        labelStyle={{ color: 'white', fontWeight: 'bold' }}
                        formatter={(value) => [`₹${value}`, 'Price']}
                      />
                      <Legend wrapperStyle={{ color: '#e2e8f0' }} />
                      <Line 
                        type="monotone" 
                        dataKey="price" 
                        name="Closing Price"
                        stroke={lineStroke} 
                        strokeWidth={3} 
                        dot={{ r: 4, fill: lineStroke }} 
                        activeDot={{ r: 8 }} 
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center px-4">
                    <div className="text-slate-400 mb-4">
                      <BarChart2 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p className="text-lg font-semibold">No price data available</p>
                    </div>
                    <div className="text-sm text-slate-500 space-y-1">
                      {!stockData.yahooSymbol || stockData.yahooSymbol === 'N/A' || stockData.yahooSymbol === 'UNKNOWN.NS' ? (
                        <>
                          <p>❌ Invalid Yahoo Finance symbol</p>
                          <p className="text-xs">Backend provided: {stockData.yahooSymbol || 'null'}</p>
                          <p className="text-xs mt-2">Expected format: SYMBOL.NS (e.g., RELIANCE.NS)</p>
                        </>
                      ) : (
                        <>
                          <p>⚠️ Unable to fetch price data for {stockData.yahooSymbol}</p>
                          <p className="text-xs">Yahoo Finance API may be unavailable or symbol is incorrect</p>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </ParticleCard>

            {/* News Announcements Section */}
            <ParticleCard
              className="p-6 rounded-xl shadow-lg border border-slate-700 card--border-glow"
              style={{
                backgroundColor: '#060010',
                borderColor: '#392e4e'
              }}
              disableAnimations={false}
              particleCount={12}
              glowColor={isIncrease ? '34, 197, 94' : '239, 68, 68'}
              enableTilt={false}
              clickEffect={true}
              enableMagnetism={false}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-semibold text-white flex items-center gap-2">
                  <Newspaper className="w-6 h-6" />
                  Recent News & Announcements
                </h3>
                <span className="text-sm text-slate-400">
                  {stockData.announcements?.length || 0} announcements
                </span>
              </div>
              
              <div className="overflow-y-auto pr-2" style={{ maxHeight: '400px' }}>
                {stockData.announcements && stockData.announcements.length > 0 ? (
                <div className="space-y-4">
                  {stockData.announcements.map((announcement, index) => (
                    <div 
                      key={announcement.news_id} 
                      className="bg-slate-900/50 p-4 rounded-lg border border-slate-700 hover:border-slate-600 transition-all hover:bg-slate-900/70"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            {announcement.is_critical && (
                              <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs font-semibold rounded">
                                CRITICAL
                              </span>
                            )}
                            <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs font-semibold rounded">
                              {announcement.category}
                            </span>
                            <span className="text-xs text-slate-500">
                              {announcement.subcategory}
                            </span>
                          </div>
                          
                          <h4 className="text-sm font-semibold text-slate-200 mb-2 leading-relaxed">
                            {announcement.description}
                          </h4>
                          
                          <p className="text-xs text-slate-400 mb-3 leading-relaxed line-clamp-2">
                            {announcement.headline}
                          </p>
                          
                          <div className="flex items-center gap-4 text-xs text-slate-500">
                            <span className="flex items-center gap-1">
                              <FileText className="w-3 h-3" />
                              {announcement.date}
                            </span>
                            <span>{announcement.time}</span>
                          </div>
                        </div>
                        
                        {announcement.pdf_flag && (
                          <a 
                            href={announcement.attachment_url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex-shrink-0 p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                          >
                            <ExternalLink className="w-4 h-4 text-slate-400" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                ) : (
                  <div className="text-center py-8 text-slate-400">
                    <p>No announcements available</p>
                  </div>
                )}
              </div>
              
              {/* Custom Scrollbar Styles */}
              <style jsx>{`
                .overflow-y-auto::-webkit-scrollbar {
                  width: 6px;
                }
                .overflow-y-auto::-webkit-scrollbar-track {
                  background: #1e293b;
                  border-radius: 3px;
                }
                .overflow-y-auto::-webkit-scrollbar-thumb {
                  background: #475569;
                  border-radius: 3px;
                }
                .overflow-y-auto::-webkit-scrollbar-thumb:hover {
                  background: #64748b;
                }
              `}</style>
            </ParticleCard>
          </div>
        </div>
        </div>
      </div>
      </div>
    </>
  )
}

export default ResultsPage
