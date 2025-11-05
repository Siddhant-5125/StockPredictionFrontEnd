import { apiRequest } from './config'

// API Service Functions

/**
 * Test backend connectivity
 * @returns {Promise<Object>} - Response with success status
 */
export const testConnection = async () => {
  console.log('🔍 Testing backend connection...')
  return await apiRequest('/api/v1/health', {
    method: 'GET'
  })
}

/**
 * Analyze stock - Send BSE code to backend for stock analysis and prediction
 * 
 * Backend: Flask API running on localhost:5000
 * Endpoint: POST /api/v1/analyze
 * Processing time: 5-15 seconds
 * 
 * @param {string} bseCode - The BSE code of the stock to analyze
 * @param {number} days - Lookback days for sentiment analysis (default: 25)
 * @returns {Promise<Object>} - Response with success status and data/error
 * 
 * Response format:
 * {
 *   analysis_timestamp: string,
 *   bse_code: string,
 *   company_name: string,
 *   yahoo_symbol: string,
 *   lookback_days: number,
 *   price_prediction: {
 *     prediction: "UP" | "DOWN",
 *     confidence: number,
 *     confidence_level: "low" | "medium" | "high",
 *     probability: number,
 *     latest_close: number,
 *     latest_date: string,
 *     next_trading_day: string,
 *     symbol: string
 *   },
 *   sentiment_analysis: {
 *     final_sentiment: number,
 *     signal: "positive" | "negative" | "neutral",
 *     confidence: "low" | "medium" | "high",
 *     total_news: number
 *   },
 *   fused_signal: {
 *     final_signal: "BUY" | "SELL" | "HOLD",
 *     final_score: number,
 *     signal_strength: "weak" | "medium" | "strong",
 *     technical_signal: "UP" | "DOWN",
 *     sentiment_signal: "positive" | "negative" | "neutral",
 *     technical_confidence: number,
 *     sentiment_score: number,
 *     components: {
 *       technical_weight: number,
 *       sentiment_weight: number
 *     }
 *   },
 *   announcements: Array<{
 *     news_id: string,
 *     scrip_code: string,
 *     company_name: string,
 *     date: string,
 *     time: string,
 *     timestamp: string,
 *     headline: string,
 *     description: string,
 *     full_content: string,
 *     category: string,
 *     subcategory: string,
 *     announcement_type: string,
 *     attachment_url: string,
 *     pdf_flag: boolean,
 *     is_critical: boolean
 *   }>
 * }
 */
export const analyzeStock = async (bseCode, days = 25) => {
  console.log('📊 Analyzing stock with BSE code:', bseCode, 'Days:', days)
  return await apiRequest('/api/v1/analyze', {
    method: 'POST',
    body: JSON.stringify({
      bse_code: bseCode,
      days: days
    })
  })
}

/**
 * Transform backend response to format compatible with ResultsPage
 * @param {Object} apiData - Raw API response from analyzeStock
 * @returns {Object} - Transformed data for ResultsPage
 */
export const transformStockData = (apiData) => {
  if (!apiData) return null

  // Debug logging
  console.log('🔍 Raw API Data:', apiData)
  console.log('🔍 Direction Prediction:', apiData.direction_prediction)
  console.log('🔍 Sentiment Analysis:', apiData.sentiment_analysis)
  console.log('🔍 Fused Signal:', apiData.fused_signal)
  console.log('🔍 Announcements:', apiData.announcements?.length || 0)

  // Handle both old format (direction) and new format (prediction)
  const prediction = apiData.direction_prediction?.prediction || 
                     apiData.price_prediction?.direction || 
                     'Decrease'
  const isIncrease = prediction === 'Increase' || prediction === 'UP'
  
  // Extract confidence with fallback
  const confidence = apiData.direction_prediction?.confidence ?? 
                     apiData.price_prediction?.confidence ?? 
                     0.5
  
  // Extract sentiment data
  const sentimentData = apiData.sentiment_analysis || {}
  const newsAnalyzed = sentimentData.news_analyzed ?? 
                       sentimentData.total_news ?? 
                       sentimentData.news_count ?? 
                       0
  
  // Extract fused signal
  const fusedData = apiData.fused_signal || {}
  const fusedSignal = fusedData.signal ?? fusedData.final_signal ?? fusedData.action ?? 'HOLD'
  const fusedStrength = fusedData.strength ?? fusedData.signal_strength ?? 'Weak'
  
  // Ensure announcements is an array
  const announcements = Array.isArray(apiData.announcements) ? apiData.announcements : []
  
  return {
    symbol: apiData.yahoo_symbol?.split('.')[0] || apiData.symbol || 'N/A',
    name: apiData.company_name || 'Unknown Company',
    bseCode: apiData.bse_code,
    yahooSymbol: apiData.yahoo_symbol || `${apiData.symbol}.NS`,
    
    // Prediction info - Direction only (no prices)
    prediction: isIncrease ? 'Increase' : 'Decrease',
    confidence: confidence,
    confidenceLevel: confidence >= 0.7 ? 'high' : 
                     confidence >= 0.5 ? 'medium' : 'low',
    
    // Sentiment
    sentiment: sentimentData.overall_sentiment ?? 
               sentimentData.sentiment_label ?? 
               sentimentData.signal ?? 
               'NEUTRAL',
    sentimentScore: sentimentData.sentiment_score ?? 
                    sentimentData.overall_score ?? 
                    0,
    sentimentConfidence: sentimentData.confidence ?? 0,
    totalNews: newsAnalyzed,
    
    // Fused signal
    fusedSignal: fusedSignal.toUpperCase(),
    fusedStrength: fusedStrength.charAt(0).toUpperCase() + fusedStrength.slice(1).toLowerCase(),
    fusedConfidence: fusedData.final_score ?? fusedData.confidence ?? 0,
    recommendation: fusedData.recommendation ?? '',
    
    // Analysis metadata
    analysisTimestamp: apiData.analysis_metadata?.analyzed_at ?? 
                       apiData.analysis_timestamp ?? 
                       new Date().toISOString(),
    
    // Announcements/News
    announcements: announcements,
    
    // Stats for display
    stats: {
      currentPrice: 'N/A', // Not provided by model
      confidence: `${(confidence * 100).toFixed(1)}%`,
      sentiment: sentimentData.overall_sentiment ?? 
                 sentimentData.sentiment_label ?? 
                 'NEUTRAL',
      signalStrength: fusedStrength,
      technicalScore: `${(confidence * 100).toFixed(1)}%`,
      newsAnalyzed: newsAnalyzed
    }
  }
}

// Export all API functions
export default {
  testConnection,
  analyzeStock,
  transformStockData
}
