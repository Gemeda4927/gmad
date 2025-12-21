'use client'

import { useEffect, useState } from 'react'
import { apiClient } from '@/lib/api/client'
import EventList from './EventList'
import Loading from '@/components/shared/Loading'

interface EventsClientProps {
  limit?: number
}

export default function EventsClient({ limit = 6 }: EventsClientProps) {
  const [events, setEvents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await apiClient.get(`/events?limit=${limit}`)
        setEvents(data.data.events || [])
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [limit])

  if (loading) return <Loading />
  if (error) return <div className="text-red-500">Error: {error}</div>
  if (!events.length) return <div>No events found</div>

  return <EventList events={events} />
}
