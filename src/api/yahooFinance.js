/**
 * Yahoo Finance API Service
 * Fetches historical stock price data for chart display
 */

/**
 * Helper function to try fetching from Yahoo Finance
 */
const tryFetchYahooData = async (symbol, period1, period2) => {
  try {
    const url = `https://query1.finance.yahoo.com/v7/finance/chart/${symbol}?period1=${period1}&period2=${period2}&interval=1d&indicators=quote&includeTimestamps=true`
    console.log(`🔗 Fetching from: ${url}`)
    
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    })
    
    if (!response.ok) {
      console.error(`❌ Yahoo Finance API error: ${response.status} ${response.statusText}`)
      return null
    }
    
    const data = await response.json()
    
    // Check if response has valid data
    if (!data.chart?.result?.[0]?.timestamp?.length) {
      console.warn(`⚠️ No data found for ${symbol}`)
      return null
    }
    
    return data
  } catch (error) {
    console.error(`❌ Error fetching ${symbol}:`, error.message)
    return null
  }
}

/**
 * Fetch historical stock data from Yahoo Finance
 * @param {string} symbol - Yahoo Finance symbol (e.g., 'RELIANCE.NS')
 * @param {number} days - Number of days of historical data (default: 7)
 * @returns {Promise<Array>} - Array of price data points
 */
export const fetchYahooFinanceData = async (symbol, days = 7) => {
  try {
    console.log(`📈 Fetching ${days} days of data for ${symbol}`)
    
    // Validate symbol format
    if (!symbol || symbol === 'N/A' || symbol === 'UNKNOWN.NS') {
      console.warn('⚠️ Invalid symbol provided:', symbol)
      return []
    }
    
    // Ensure .NS extension for Indian stocks if not present
    let yahooSymbol = symbol.includes('.') ? symbol : `${symbol}.NS`
    console.log(`📊 Using Yahoo symbol: ${yahooSymbol}`)
    
    // Calculate date range
    const endDate = new Date()
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)
    
    const period1 = Math.floor(startDate.getTime() / 1000)
    const period2 = Math.floor(endDate.getTime() / 1000)
    
    // Try fetching with .NS first
    let data = await tryFetchYahooData(yahooSymbol, period1, period2)
    
    // If .NS fails, try .BO (BSE)
    if (!data && yahooSymbol.endsWith('.NS')) {
      console.log('⚠️ .NS failed, trying .BO suffix...')
      yahooSymbol = yahooSymbol.replace('.NS', '.BO')
      data = await tryFetchYahooData(yahooSymbol, period1, period2)
    }
    
    if (!data) {
      console.error('❌ Failed to fetch data with both .NS and .BO')
      return []
    }
    
    console.log('📦 Raw Yahoo Finance response:', data)
    
    // Check if data is valid
    if (!data.chart?.result?.[0]) {
      console.error('❌ Invalid Yahoo Finance response structure:', data)
      throw new Error('Invalid response structure from Yahoo Finance')
    }
    
    // Extract price data
    const result = data.chart.result[0]
    const timestamps = result.timestamp
    const quotes = result.indicators.quote[0]
    
    if (!timestamps || !quotes || timestamps.length === 0) {
      console.error('❌ No price data found in response')
      throw new Error('No price data available')
    }
    
    // Transform to chart format
    const chartData = timestamps.map((timestamp, index) => {
      const date = new Date(timestamp * 1000)
      const closePrice = quotes.close[index]
      
      // Skip entries with null close prices
      if (closePrice === null || closePrice === undefined) {
        return null
      }
      
      return {
        date: date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
        price: parseFloat(closePrice.toFixed(2)),
        open: quotes.open[index] ? parseFloat(quotes.open[index].toFixed(2)) : null,
        high: quotes.high[index] ? parseFloat(quotes.high[index].toFixed(2)) : null,
        low: quotes.low[index] ? parseFloat(quotes.low[index].toFixed(2)) : null,
        volume: quotes.volume[index] || 0
      }
    }).filter(item => item !== null) // Remove null values
    
    console.log(`✅ Successfully fetched ${chartData.length} data points`)
    console.log('📊 Sample data:', chartData[0], chartData[chartData.length - 1])
    
    return chartData
    
  } catch (error) {
    console.error('❌ Error fetching Yahoo Finance data:', error.message)
    console.error('❌ Full error:', error)
    // Return empty array on error
    return []
  }
}

/**
 * Generate mock data as fallback if Yahoo Finance fails
 * @param {number} currentPrice - Current stock price
 * @param {number} days - Number of days
 * @returns {Array} - Mock price data
 */
export const generateFallbackData = (currentPrice, days = 7) => {
  const data = []
  const basePrice = currentPrice
  
  for (let i = days; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    
    // Generate slight variations around base price
    const variation = (Math.random() - 0.5) * (basePrice * 0.02) // ±2% variation
    const price = parseFloat((basePrice + variation).toFixed(2))
    
    data.push({
      date: date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
      price: price
    })
  }
  
  return data
}
