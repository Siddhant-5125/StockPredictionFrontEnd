import React from 'react'

function Footer() {
  return (
    <footer className="w-full bg-slate-800 border-t border-slate-700 p-6 text-center text-slate-500">
      <p>© {new Date().getFullYear()} PredictoStock. All rights reserved.</p>
      <p className="text-sm mt-1">This is a mock application. Not financial advice.</p>
    </footer>
  )
}

export default Footer
