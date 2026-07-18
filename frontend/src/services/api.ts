import axios from 'axios'

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || '',
    headers: {
        'Content-Type': 'application/json',
    },
})

api.interceptors.request.use((config) => {
    const stored = localStorage.getItem('auth-storage')
    if (stored) {
        try {
            const parsed = JSON.parse(stored)
            const session = parsed?.state?.session
            if (session?.sub) {
                config.headers.Authorization = `Bearer ${session.sub}`
            }
        } catch {
            // ignore parse errors
        }
    }
    return config
})

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('auth-storage')
            window.location.href = '/login'
        }
        return Promise.reject(error)
    },
)

export default api