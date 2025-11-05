import React, { useState, useEffect } from 'react'
import { Loader2, Brain, TrendingUp, Newspaper, CheckCircle } from 'lucide-react'
import Squares from './Squares'

const LoadingPage = ({ stockName }) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [dots, setDots] = useState('')

  const steps = [
    { icon: Brain, text: 'Fetching stock data', duration: 0 },
    { icon: TrendingUp, text: 'Running AI prediction model', duration: 5000 },
    { icon: Newspaper, text: 'Analyzing news sentiment', duration: 10000 },
    { icon: CheckCircle, text: 'Generating insights', duration: 15000 }
  ]

  useEffect(() => {
    // Animate dots
    const dotsInterval = setInterval(() => {
      setDots(prev => (prev.length >= 3 ? '' : prev + '.'))
    }, 500)

    return () => clearInterval(dotsInterval)
  }, [])

  useEffect(() => {
    // Progress through steps
    const timers = steps.map((step, index) => {
      return setTimeout(() => {
        setCurrentStep(index)
      }, step.duration)
    })

    return () => timers.forEach(timer => clearTimeout(timer))
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 w-full h-full">
        <Squares 
          direction="up"
          speed={0.3}
          borderColor="#8b5cf6"
          squareSize={40}
          hoverFillColor="#6d28d9"
          disableHover={true}
        />
      </div>

      {/* Loading Content */}
      <div className="relative z-10 max-w-md w-full">
        <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 shadow-2xl">
          {/* Spinner */}
          <div className="flex justify-center mb-6">
            <Loader2 className="w-16 h-16 text-purple-400 animate-spin" />
          </div>

          {/* Stock Name */}
          <h2 className="text-2xl font-bold text-white text-center mb-2">
            Analyzing {stockName}
          </h2>
          <p className="text-slate-400 text-center mb-8">
            This may take 2-4 minutes{dots}
          </p>
          <p className="text-xs text-slate-500 text-center mb-8">
            First-time analysis may take longer due to ML model initialization
          </p>

          {/* Progress Steps */}
          <div className="space-y-4">
            {steps.map((step, index) => {
              const StepIcon = step.icon
              const isActive = index === currentStep
              const isCompleted = index < currentStep

              return (
                <div 
                  key={index}
                  className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
                    isActive 
                      ? 'bg-purple-500/20 border border-purple-500/50' 
                      : isCompleted 
                        ? 'bg-green-500/20 border border-green-500/50' 
                        : 'bg-slate-800/50 border border-slate-700'
                  }`}
                >
                  <div className={`flex-shrink-0 ${
                    isActive 
                      ? 'text-purple-400 animate-pulse' 
                      : isCompleted 
                        ? 'text-green-400' 
                        : 'text-slate-500'
                  }`}>
                    <StepIcon className="w-5 h-5" />
                  </div>
                  <span className={`text-sm ${
                    isActive || isCompleted ? 'text-white font-medium' : 'text-slate-400'
                  }`}>
                    {step.text}
                  </span>
                  {isActive && (
                    <Loader2 className="w-4 h-4 text-purple-400 animate-spin ml-auto" />
                  )}
                  {isCompleted && (
                    <CheckCircle className="w-4 h-4 text-green-400 ml-auto" />
                  )}
                </div>
              )
            })}
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-purple-500 to-purple-600 h-full rounded-full transition-all duration-1000 ease-out"
                style={{ 
                  width: `${((currentStep + 1) / steps.length) * 100}%` 
                }}
              />
            </div>
            <p className="text-xs text-slate-500 text-center mt-2">
              Step {currentStep + 1} of {steps.length}
            </p>
          </div>

          {/* Info Message */}
          <div className="mt-6 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <p className="text-xs text-blue-300 text-center leading-relaxed">
              💡 Processing includes: Real-time data from BSE API, BERT sentiment analysis (439MB model), 
              XGBoost price prediction, and multi-factor signal fusion
            </p>
          </div>
          <div className="mt-3 p-2 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
            <p className="text-xs text-yellow-300 text-center">
              ⏱️ First-time runs may take longer while downloading ML models
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoadingPage
