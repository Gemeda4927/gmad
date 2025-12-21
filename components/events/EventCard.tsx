import { Event } from '@/types/events'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { format } from 'date-fns'

interface EventCardProps {
  event: Event
}

export default function EventCard({ event }: EventCardProps) {
  return (
    <Card className="hover:shadow-xl transition-all duration-300">
      <div className="space-y-4">
        {/* Event Image */}
        <div className="h-48 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
          {event.title}
        </div>

        {/* Event Details */}
        <div>
          <h3 className="text-xl font-bold text-gray-900">{event.title}</h3>
          <p className="text-gray-600 mt-2 line-clamp-2">{event.description}</p>
          
          <div className="mt-4 space-y-2 text-sm text-gray-500">
            <div className="flex items-center">
              <span className="font-medium">Date:</span>
              <span className="ml-2">
                {format(new Date(event.startDate), 'MMM dd, yyyy')}
              </span>
            </div>
            <div className="flex items-center">
              <span className="font-medium">Location:</span>
              <span className="ml-2">{event.location}</span>
            </div>
            <div className="flex items-center">
              <span className="font-medium">Price:</span>
              <span className="ml-2">
                {event.price > 0 ? `$${event.price}` : 'Free'}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center pt-4 border-t">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            event.status === 'published' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-yellow-100 text-yellow-800'
          }`}>
            {event.status}
          </span>
          <Button href={`/events/${event._id}`} variant="outline">
            View Details
          </Button>
        </div>
      </div>
    </Card>
  )
}
