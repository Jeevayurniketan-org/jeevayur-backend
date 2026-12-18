export const DOCTOR_ROUTES = {
  DASHBOARD: '/dashboard',
} as const;

export const HEALTH_ROUTES = {
  CHECK: '/',
} as const;

export const TREATMENT_ROUTES = {
  LIST: '/',
  FAQS: '/faqs',
} as const;

export const PATIENT_ROUTES = {
  LIST: '/',
  CREATE: '/',
  UPDATE_STATUS: '/:id/status',
} as const;

export const APPOINTMENT_ROUTES = {
  CREATE: '/',
  LIST: '/',
  UPDATE_STATUS: '/:id/status',
} as const;

export const YOGA_ROUTES = {
  LIST: '/',
  GET_BY_ID: '/:id',
  CREATE: '/',
  UPDATE: '/:id',
  DELETE: '/:id',
} as const;

export const GALLERY_ROUTES = {
  LIST: '/',
  IMAGE: '/image/:key(*)',
  CREATE: '/',
  UPDATE: '/:id',
  DELETE: '/:id',
  RESET_DEFAULTS: '/reset-defaults',
} as const;

export const SOCIAL_LINK_ROUTES = {
  LIST: '/',
  BULK_SAVE: '/bulk',
  CREATE: '/',
  UPDATE: '/:id',
  DELETE: '/:id',
} as const;
