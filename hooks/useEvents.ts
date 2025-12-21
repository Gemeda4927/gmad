'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { eventsAPI } from '@/lib/api/events'
import { CreateEventRequest, UpdateEventRequest } from '@/types/events'
import toast from 'react-hot-toast'

export function useEvents() {
  const queryClient = useQueryClient()

  // Get all events
  const getEvents = (params?: any) => {
    return useQuery({
      queryKey: ['events', params],
      queryFn: () => eventsAPI.getAllEvents(params),
    })
  }

  // Get single event
  const getEvent = (id: string) => {
    return useQuery({
      queryKey: ['event', id],
      queryFn: () => eventsAPI.getEvent(id),
      enabled: !!id,
    })
  }

  // Get upcoming events
  const getUpcomingEvents = () => {
    return useQuery({
      queryKey: ['upcomingEvents'],
      queryFn: () => eventsAPI.getUpcomingEvents(),
    })
  }

  // Get my events
  const getMyEvents = () => {
    return useQuery({
      queryKey: ['myEvents'],
      queryFn: () => eventsAPI.getMyEvents(),
    })
  }

  // Create event mutation
  const createEvent = useMutation({
    mutationFn: eventsAPI.createEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] })
      queryClient.invalidateQueries({ queryKey: ['myEvents'] })
      toast.success('Event created successfully!')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to create event')
    },
  })

  // Update event mutation
  const updateEvent = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateEventRequest }) =>
      eventsAPI.updateEvent(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['events'] })
      queryClient.invalidateQueries({ queryKey: ['event', variables.id] })
      queryClient.invalidateQueries({ queryKey: ['myEvents'] })
      toast.success('Event updated successfully!')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to update event')
    },
  })

  // Delete event mutation
  const deleteEvent = useMutation({
    mutationFn: eventsAPI.deleteEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] })
      queryClient.invalidateQueries({ queryKey: ['myEvents'] })
      toast.success('Event deleted successfully!')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to delete event')
    },
  })

  // Publish event mutation
  const publishEvent = useMutation({
    mutationFn: eventsAPI.publishEvent,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['events'] })
      queryClient.invalidateQueries({ queryKey: ['event', id] })
      queryClient.invalidateQueries({ queryKey: ['myEvents'] })
      toast.success('Event published successfully!')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to publish event')
    },
  })

  return {
    getEvents,
    getEvent,
    getUpcomingEvents,
    getMyEvents,
    createEvent: createEvent.mutate,
    isCreatingEvent: createEvent.isPending,
    updateEvent: updateEvent.mutate,
    isUpdatingEvent: updateEvent.isPending,
    deleteEvent: deleteEvent.mutate,
    isDeletingEvent: deleteEvent.isPending,
    publishEvent: publishEvent.mutate,
    isPublishingEvent: publishEvent.isPending,
  }
}
