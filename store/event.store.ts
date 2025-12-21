import { create } from 'zustand'
import { Event } from '@/types/events'

interface EventState {
  selectedEvent: Event | null
  events: Event[]
  setSelectedEvent: (event: Event | null) => void
  setEvents: (events: Event[]) => void
  addEvent: (event: Event) => void
  updateEvent: (event: Event) => void
  removeEvent: (id: string) => void
}

export const eventStore = create<EventState>((set) => ({
  selectedEvent: null,
  events: [],
  setSelectedEvent: (event) => set({ selectedEvent: event }),
  setEvents: (events) => set({ events }),
  addEvent: (event) => set((state) => ({ events: [...state.events, event] })),
  updateEvent: (event) =>
    set((state) => ({
      events: state.events.map((e) => (e._id === event._id ? event : e)),
    })),
  removeEvent: (id) =>
    set((state) => ({
      events: state.events.filter((e) => e._id !== id),
    })),
}))
