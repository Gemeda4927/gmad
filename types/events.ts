export interface Event {
  _id: string
  title: string
  description: string
  eventType: string
  startDate: string
  endDate: string
  locationType: string
  address: Record<string, any>
  maxAttendees: number
  price: number
  categories: string[]
  tags: string[]
  organizer: {
    _id: string
    name: string
    email: string
  }
  status: 'draft' | 'published' | 'cancelled' | 'completed'
  isPublished: boolean
  publishedAt?: string
  createdAt: string
  updatedAt: string
}

export interface CreateEventRequest {
  title: string
  description: string
  eventType: string
  startDate: string
  endDate: string
  locationType: string
  address: string
  maxAttendees: number
  price: number
  categories: string
  tags: string
}

export interface UpdateEventRequest {
  title?: string
  description?: string
  eventType?: string
  startDate?: string
  endDate?: string
  locationType?: string
  address?: string
  maxAttendees?: number
  price?: number
  categories?: string
  tags?: string
  status?: string
}

export interface PaginatedResponse<T> {
  success: boolean
  data: {
    events: T[]
    total: number
    page: number
    totalPages: number
  }
}
