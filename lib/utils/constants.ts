export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1',
  TIMEOUT: 10000,
}

export const USER_ROLES = {
  SUPERADMIN: 'superadmin',
  ADMIN: 'admin',
  ORGANIZER: 'organizer',
  USER: 'user',
}

export const PERMISSIONS = {
  VIEW_USERS: 'view_users',
  CREATE_USERS: 'create_users',
  UPDATE_USERS: 'update_users',
  DELETE_USERS: 'delete_users',
  VIEW_EVENTS: 'view_events',
  CREATE_EVENTS: 'create_events',
  UPDATE_EVENTS: 'update_events',
  DELETE_EVENTS: 'delete_events',
  PUBLISH_EVENTS: 'publish_events',
  VIEW_BLOGS: 'view_blogs',
  CREATE_BLOGS: 'create_blogs',
  UPDATE_BLOGS: 'update_blogs',
  DELETE_BLOGS: 'delete_blogs',
  MANAGE_ALL: 'manage_all',
}

export const EVENT_STATUS = {
  DRAFT: 'draft',
  PUBLISHED: 'published',
  CANCELLED: 'cancelled',
  COMPLETED: 'completed',
}
