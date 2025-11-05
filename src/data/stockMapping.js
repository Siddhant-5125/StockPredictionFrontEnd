// Stock Mapping: BSE Code -> (Yahoo Finance Symbol, Company Name)
// This mapping is used to send the correct identifiers to the backend for stock data fetching and predictions

export const STOCK_MAPPING = {
  // IT & Technology
  '532540': ('TCS.NS', 'Tata Consultancy Services'),
  '500209': ('INFY.NS', 'Infosys'),
  '507685': ('WIPRO.NS', 'Wipro'),
  '532281': ('HCLTECH.NS', 'HCL Technologies'),
  '532454': ('TECHM.NS', 'Tech Mahindra'),
  
  // Banking & Financial Services
  '500180': ('HDFCBANK.NS', 'HDFC Bank'),
  '532174': ('ICICIBANK.NS', 'ICICI Bank'),
  '500112': ('SBIN.NS', 'State Bank of India'),
  '532215': ('AXISBANK.NS', 'Axis Bank'),
  '500034': ('BAJFINANCE.NS', 'Bajaj Finance'),
  '532978': ('BAJAJFINSV.NS', 'Bajaj Finserv'),
  '500247': ('KOTAKBANK.NS', 'Kotak Mahindra Bank'),
  
  // Energy & Oil
  '500325': ('RELIANCE.NS', 'Reliance Industries'),
  '532555': ('NTPC.NS', 'NTPC Limited'),
  '500547': ('BPCL.NS', 'Bharat Petroleum'),
  '500257': ('ONGC.NS', 'Oil and Natural Gas Corporation'),
  '532712': ('ADANIGREEN.NS', 'Adani Green Energy'),
  '512599': ('ADANIENT.NS', 'Adani Enterprises'),
  
  // FMCG & Consumer
  '500696': ('HINDUNILVR.NS', 'Hindustan Unilever'),
  '500875': ('ITC.NS', 'ITC Limited'),
  '500790': ('NESTLEIND.NS', 'Nestle India'),
  '532830': ('BRITANNIA.NS', 'Britannia Industries'),
  '500877': ('APOLLOHOSP.NS', 'Apollo Hospitals'),
  
  // Automotive
  '532500': ('MARUTI.NS', 'Maruti Suzuki'),
  '500570': ('TATAMOTORS.NS', 'Tata Motors'),
  '532343': ('BAJAJ-AUTO.NS', 'Bajaj Auto'),
  '500530': ('BOSCHLTD.NS', 'Bosch Limited'),
  
  // Metals & Mining
  '500295': ('TATASTEEL.NS', 'Tata Steel'),
  '532281': ('HINDALCO.NS', 'Hindalco Industries'),
  '500410': ('ACC.NS', 'ACC Limited')
}

// Helper function to get stock details by BSE code
export const getStockByBSE = (bseCode) => {
  return STOCK_MAPPING[bseCode] || null
}

// Helper function to get all BSE codes
export const getAllBSECodes = () => {
  return Object.keys(STOCK_MAPPING)
}

// Helper function to get Yahoo Finance symbol by BSE code
export const getYahooSymbol = (bseCode) => {
  const stock = STOCK_MAPPING[bseCode]
  return stock ? stock[0] : null
}

// Helper function to get company name by BSE code
export const getCompanyName = (bseCode) => {
  const stock = STOCK_MAPPING[bseCode]
  return stock ? stock[1] : null
}

// Reverse mapping: Yahoo Finance Symbol -> BSE Code
export const YAHOO_TO_BSE = Object.entries(STOCK_MAPPING).reduce((acc, [bse, [yahoo, name]]) => {
  acc[yahoo] = bse
  return acc
}, {})

// Helper function to get BSE code by Yahoo Finance symbol
export const getBSEByYahoo = (yahooSymbol) => {
  return YAHOO_TO_BSE[yahooSymbol] || null
}
