import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Auth0Provider } from '@auth0/auth0-react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { HelmetProvider } from 'react-helmet-async'
import App from './App'
import './styles/index.css'

const queryClient = new QueryClient()

const auth0Domain = import.meta.env.VITE_AUTH0_DOMAIN || ''
const auth0ClientId = import.meta.env.VITE_AUTH0_CLIENT_ID || ''
const auth0Audience = import.meta.env.VITE_AUTH0_AUDIENCE || ''
const redirectUri = import.meta.env.VITE_AUTH0_REDIRECT_URI || window.location.origin

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <Auth0Provider
            domain={auth0Domain}
            clientId={auth0ClientId}
            authorizationParams={{
                redirect_uri: redirectUri,
                audience: auth0Audience,
            }}
        >
            <QueryClientProvider client={queryClient}>
                <HelmetProvider>
                    <BrowserRouter>
                        <App />
                    </BrowserRouter>
                </HelmetProvider>
            </QueryClientProvider>
        </Auth0Provider>
    </React.StrictMode>,
)