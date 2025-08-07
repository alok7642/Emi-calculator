import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { EMICalculator } from './EmiCalculator/emiCalc.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EMICalculator />
  </StrictMode>,
)
