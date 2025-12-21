import { apiClient } from './client';
import { Event, CreateEventRequest, UpdateEventRequest, PaginatedResponse } from '@/types/events';

export const eventsAPI = {
  getAllEvents: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    category?: string;
    status?: string;
  }): Promise<PaginatedResponse<Event>> => {
    return await apiClient.get('/events', { params });
  },

  getEvent: async (id: string): Promise<{ success: boolean; data: { event: Event } }> => {
    return await apiClient.get(`/events/${id}`);
  },

  getUpcomingEvents: async (): Promise<{ success: boolean; data: { events: Event[] } }> => {
    return await apiClient.get('/events/upcoming/events');
  },

  getMyEvents: async (): Promise<{ success: boolean; data: { events: Event[] } }> => {
    return await apiClient.get('/events/my/events');
  },

  createEvent: async (data: CreateEventRequest): Promise<{ success: boolean; data: { event: Event } }> => {
    return await apiClient.post('/events', data);
  },

  updateEvent: async (id: string, data: UpdateEventRequest): Promise<{ success: boolean; data: { event: Event } }> => {
    return await apiClient.patch(`/events/${id}`, data);
  },

  deleteEvent: async (id: string): Promise<{ success: boolean; message: string }> => {
    return await apiClient.delete(`/events/${id}`);
  },

  publishEvent: async (id: string): Promise<{ success: boolean; data: { event: Event } }> => {
    return await apiClient.patch(`/events/${id}/publish`);
  },
};
