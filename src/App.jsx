import React, { useState } from 'react'
import SearchPage from './pages/SearchPage'
import ResultsPage from './pages/ResultsPage'

export default function App() {
  const [view, setView] = useState('search')
  const [selectedStock, setSelectedStock] = useState(null)

  const handleStockSelect = (stockSymbol) => {
    setSelectedStock(stockSymbol)
    setView('results')
  }

  const handleBack = () => {
    setView('search')
    setSelectedStock(null)
  }

  return (
    <div className="antialiased bg-slate-900 text-white min-h-screen">
      {view === 'search' && <SearchPage onStockSelect={handleStockSelect} />}
      {view === 'results' && <ResultsPage stockSymbol={selectedStock} onBack={handleBack} />}
    </div>
  )
}
