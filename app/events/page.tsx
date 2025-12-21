'use client'

import { useState } from 'react'
import { useEvents } from '@/hooks/useEvents'
import EventList from '@/components/events/EventList'
import Loading from '@/components/shared/Loading'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export default function EventsPage() {
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    page: 1,
    limit: 12,
  })

  const { getEvents } = useEvents()
  const { data, isLoading } = getEvents(filters)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Trigger refetch with new filters
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center py-6">
        <h1 className="text-3xl font-bold text-gray-900">Events</h1>
        <p className="text-gray-600 mt-2">Discover amazing events around you</p>
      </div>

      {/* Filters */}
      <form onSubmit={handleSearch} className="bg-white p-4 rounded-lg shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Input
            placeholder="Search events..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
          <select
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          >
            <option value="">All Categories</option>
            <option value="technology">Technology</option>
            <option value="business">Business</option>
            <option value="social">Social</option>
          </select>
          <Button type="submit">Search</Button>
          <Button href="/events/create" variant="primary">
            Create Event
          </Button>
        </div>
      </form>

      {/* Events List */}
      {isLoading ? (
        <Loading />
      ) : data?.data?.events ? (
        <EventList events={data.data.events} />
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500">No events found</p>
        </div>
      )}

      {/* Pagination */}
      {data?.data?.totalPages && data.data.totalPages > 1 && (
        <div className="flex justify-center space-x-2">
          <Button
            variant="outline"
            disabled={filters.page <= 1}
            onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
          >
            Previous
          </Button>
          <span className="px-4 py-2">
            Page {filters.page} of {data.data.totalPages}
          </span>
          <Button
            variant="outline"
            disabled={filters.page >= data.data.totalPages}
            onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  )
}
