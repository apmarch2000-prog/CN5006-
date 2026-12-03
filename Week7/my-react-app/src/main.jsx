import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

import DiscountCalculator from './DiscountCalculator.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <DiscountCalculator
      productName="Laptop"
      price={800}
    />
  </React.StrictMode>
)