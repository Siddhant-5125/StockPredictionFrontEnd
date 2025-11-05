// API Configuration
// Use empty string to use Vite proxy for localhost backend
export const API_BASE_URL = ''

// Default headers for all API requests
export const getDefaultHeaders = () => ({
  'Content-Type': 'application/json'
})

// API request wrapper with error handling and extended timeout
export const apiRequest = async (endpoint, options = {}) => {
  try {
    const url = `${API_BASE_URL}${endpoint}`
    
    // Create AbortController with extended timeout for ML processing
    // Backend needs time for: BSE API calls, ML model loading (439MB BERT), 
    // sentiment analysis, XGBoost training, and signal fusion
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 300000) // 5 minutes timeout
    
    const config = {
      headers: getDefaultHeaders(),
      signal: controller.signal,
      ...options,
    }

    console.log('🔵 Making API Request:', {
      url,
      method: config.method || 'GET',
      headers: config.headers,
      body: options.body,
      timeout: '5 minutes (300 seconds)'
    })

    const response = await fetch(url, config)
    
    // Clear the timeout since request completed
    clearTimeout(timeoutId)

    console.log('🔵 API Response Status:', response.status, response.statusText)

    // Handle non-OK responses
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      console.error('❌ API Error Response:', errorData)
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    console.log('✅ API Success Response:', data)
    return { success: true, data }
  } catch (error) {
    // Check if error is due to timeout
    if (error.name === 'AbortError') {
      console.error('❌ Request Timeout:', 'Request took longer than 5 minutes')
      return { 
        success: false, 
        error: 'Request timed out after 5 minutes. The backend may be downloading ML models or processing large datasets. Please try again.' 
      }
    }
    
    console.error('❌ API Request Error:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    })
    return { success: false, error: error.message }
  }
}
