import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AppStateProvider } from './app/AppState.jsx'
import ErrorBoundary from './Components/ErrorBoundary.jsx'
import './styles/global.css'
import './styles/auth.css'
import './styles/role-selection.css'
import './styles/welcome.css'
import './styles/permissions.css'
import './styles/signup.css'
import './styles/otp.css'
import './styles/subscription.css'
import './styles/payment.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <AppStateProvider>
          <App />
        </AppStateProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
)
