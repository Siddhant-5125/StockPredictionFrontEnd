import React, { useState } from 'react'
import SearchPage from './pages/SearchPage'
import ResultsPage from './pages/ResultsPage'
import LoadingPage from './components/LoadingPage'
import { analyzeStock, transformStockData } from './api/stockApi'
import { INDIAN_STOCKS } from './data/mockData'

export default function App() {
  const [view, setView] = useState('search')
  const [selectedStock, setSelectedStock] = useState(null)
  const [loading, setLoading] = useState(false)
  const [loadingStockName, setLoadingStockName] = useState('')

  const handleStockSelect = async (stockSymbol) => {
    // Find the stock to get its BSE code
    const stock = INDIAN_STOCKS.find(s => s.symbol === stockSymbol)
    
    if (!stock || !stock.bseCode) {
      console.error('Stock or BSE code not found for:', stockSymbol)
      return
    }

    console.log(`Analyzing ${stock.name} (BSE: ${stock.bseCode})...`)
    
    // Set loading state and stock name
    setLoading(true)
    setLoadingStockName(stock.name)
    setView('loading')
    
    try {
      // Call the backend API with BSE code
      const result = await analyzeStock(stock.bseCode)
      
      if (result.success) {
        console.log('✅ Analysis successful:', result.data)
        
        // Transform the API data for ResultsPage
        const transformedData = transformStockData(result.data)
        console.log('📊 Transformed data:', transformedData)
        
        // Store the transformed data and navigate to results
        setSelectedStock(transformedData)
        setView('results')
      } else {
        console.error('❌ Analysis failed:', result.error)
        alert(`Failed to analyze stock: ${result.error}\n\nCheck console for details.`)
      }
    } catch (error) {
      console.error('❌ Error analyzing stock:', error)
      alert(`An error occurred: ${error.message}\n\nCheck console for details.`)
    } finally {
      setLoading(false)
    }
  }

  const handleBack = () => {
    setView('search')
    setSelectedStock(null)
  }

  return (
    <div className="antialiased bg-slate-900 text-white min-h-screen">
      {view === 'search' && <SearchPage onStockSelect={handleStockSelect} />}
      {view === 'loading' && <LoadingPage stockName={loadingStockName} />}
      {view === 'results' && selectedStock && <ResultsPage stockData={selectedStock} onBack={handleBack} />}
    </div>
  )
}
