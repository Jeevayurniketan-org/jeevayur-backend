export const DOCTOR_ROUTES = {
    DASHBOARD: '/dashboard',
};
export const HEALTH_ROUTES = {
    CHECK: '/',
};
export const TREATMENT_ROUTES = {
    LIST: '/',
    FAQS: '/faqs',
};
export const PATIENT_ROUTES = {
    LIST: '/',
    CREATE: '/',
    UPDATE_STATUS: '/:id/status',
};
export const APPOINTMENT_ROUTES = {
    CREATE: '/',
    LIST: '/',
    UPDATE_STATUS: '/:id/status',
};
export const YOGA_ROUTES = {
    LIST: '/',
    GET_BY_ID: '/:id',
    CREATE: '/',
    UPDATE: '/:id',
    DELETE: '/:id',
};
export const GALLERY_ROUTES = {
    LIST: '/',
    IMAGE: '/images/*key',
    CREATE: '/',
    UPDATE: '/:id',
    DELETE: '/:id',
    RESET_DEFAULTS: '/reset',
};
export const SOCIAL_LINK_ROUTES = {
    LIST: '/',
    BULK_SAVE: '/bulk',
    CREATE: '/',
    UPDATE: '/:id',
    DELETE: '/:id',
};
