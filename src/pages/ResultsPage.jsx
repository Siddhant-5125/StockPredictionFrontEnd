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
  Loader2
} from 'lucide-react'
import { MOCK_DATA } from '../data/mockData'
import Squares from '../components/Squares'

function ResultsPage({ stockSymbol, onBack }) {
  const [loading, setLoading] = useState(true)
  const [stockData, setStockData] = useState(null)

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => {
      const data = MOCK_DATA[stockSymbol] || MOCK_DATA['DEFAULT']
      setStockData(data)
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [stockSymbol])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center p-4 relative overflow-hidden">
        {/* Squares Background - Blue for Loading */}
        <div className="absolute inset-0 w-full h-full">
          <Squares 
            direction="up"
            speed={0.2}
            borderColor="#3b82f6"
            squareSize={40}
            disableHover={true}
            hoverFillColor="#1e40af"
          />
        </div>
        
        {/* Loading Spinner */}
        <div className="relative z-10">
          <Loader2 className="w-12 h-12 text-blue-400 animate-spin" />
        </div>
      </div>
    )
  }

  if (!stockData) {
    return (
      <div className="flex-grow flex items-center justify-center text-center p-4">
        <p className="text-xl text-red-500">Could not load stock data.</p>
      </div>
    )
  }

  const isIncrease = stockData.prediction === 'Increase'
  const predictionColor = isIncrease ? 'text-green-400' : 'text-red-400'
  const PredictionIcon = isIncrease ? ArrowUpCircle : ArrowDownCircle
  const lineStroke = isIncrease ? '#22c55e' : '#ef4444'

  const statsMap = [
    { key: 'currentPrice', title: 'Current Price', icon: <DollarSign className="w-5 h-5 text-slate-400" /> },
    { key: 'dayHigh', title: 'Day High', icon: <TrendingUp className="w-5 h-5 text-slate-400" /> },
    { key: 'dayLow', title: 'Day Low', icon: <TrendingDown className="w-5 h-5 text-slate-400" /> },
    { key: 'volume', title: 'Volume', icon: <BarChart2 className="w-5 h-5 text-slate-400" /> },
    { key: '52WeekHigh', title: '52-Wk High', icon: <Package className="w-5 h-5 text-slate-400" /> },
    { key: '52WeekLow', title: '52-Wk Low', icon: <Package className="w-5 h-5 text-slate-400" /> },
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
            <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700 mb-6">
              <h3 className="text-xl font-semibold text-slate-200 mb-4">Next Day Prediction</h3>
              <div className="flex items-center justify-center space-x-4">
                <PredictionIcon className={`w-20 h-20 ${predictionColor}`} />
                <div className="text-left">
                  <p className={`text-4xl font-bold ${predictionColor}`}>{stockData.prediction}</p>
                  <p className="text-lg text-slate-300">AI model confidence: 85%</p>
                </div>
              </div>
            </div>

            <h3 className="text-2xl font-semibold text-slate-200 pt-4 mb-6">Key Statistics</h3>
            <div className="grid grid-cols-2 gap-4">
              {statsMap.map(stat => (
                <StatCard key={stat.key} icon={stat.icon} title={stat.title} value={stockData.stats[stat.key]} />
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
            <h3 className="text-2xl font-semibold text-white mb-6">7-Day Price Trend</h3>
            <div className="w-full h-96">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stockData.graphData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" domain={["dataMin - 10", "dataMax + 10"]} />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(20, 30, 40, 0.9)', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', border: '1px solid #334155' }} itemStyle={{ color: '#e2e8f0' }} labelStyle={{ color: 'white', fontWeight: 'bold' }} />
                  <Legend wrapperStyle={{ color: '#e2e8f0' }} />
                  <Line type="monotone" dataKey="price" stroke={lineStroke} strokeWidth={3} dot={{ r: 4, fill: lineStroke }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  )
}

export default ResultsPage
