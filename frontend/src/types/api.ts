export interface ApiResponse<T = unknown> {
    data: T
    message?: string
    status: number
}

export interface PaginatedResponse<T> {
    items: T[]
    total: number
    page: number
    per_page: number
}