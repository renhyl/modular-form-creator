import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from 'styled-components'
import App from './App'
import { GlobalStyles } from './design-system/theme/GlobalStyles'
import { theme } from './design-system/theme/theme'
import { createQueryClient } from './queries/createQueryClient'
import { EditBufferProvider } from './state/EditBufferProvider'
import { ToastProvider } from './state/ToastProvider'

const queryClient = createQueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        <ToastProvider>
          {/* Above the router so buffered edits survive navigation between a
              resource's pages, and in memory only so a refresh discards them. */}
          <EditBufferProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </EditBufferProvider>
        </ToastProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </StrictMode>,
)
