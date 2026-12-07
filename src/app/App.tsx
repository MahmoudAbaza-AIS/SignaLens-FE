import { useEffect } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { AppProviders } from '@/app/providers'
import { applyTheme } from '@/shared/lib/preferences'
import LoginPage from '@/LoginPage'
import { Routes, Route } from 'react-router-dom'
import OverviewPage from '@/modules/overview/OverviewPage'

/** App composition root for the modular monolith. */
export default function App() {
  useEffect(() => {
    applyTheme()
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => applyTheme()
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return (
    <AppProviders>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<OverviewPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </BrowserRouter>
    </AppProviders>
    
  )
}
