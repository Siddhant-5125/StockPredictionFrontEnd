import React, { useState, useEffect, useRef } from 'react'
import { Search as SearchIcon, TrendingUp, TrendingDown } from 'lucide-react'
import { INDIAN_STOCKS, TICKER_STOCKS } from '../data/mockData'
import Squares from '../components/Squares'
import DecryptedText from '../components/DecryptedText'
import SpotlightCard from '../components/SpotlightCard'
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
          <SpotlightCard 
            className="px-12 py-8 shadow-2xl"
            spotlightColor="rgba(168, 85, 247, 0.3)"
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
          </SpotlightCard>
          
          <SearchComponent onStockSelect={onStockSelect} />

          {/* Stock Ticker */}
          <div className="w-[80%] mx-auto mt-8">
            {/* <h2 className="text-blue-400 text-3xl font-semibold mb-4 text-center">Live Market Predictions</h2> */}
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
        </div>
      </div>
    </>
  )
}

export default SearchPage
