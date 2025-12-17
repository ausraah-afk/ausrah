// Admin Dashboard Routes Structure
// This file documents the admin dashboard routing

export const ADMIN_ROUTES = {
    // Main Dashboard
    DASHBOARD: '/admin',

    // Content Management
    EXPERTS: '/admin/experts',
    EXPERTS_NEW: '/admin/experts/new',
    EXPERTS_EDIT: '/admin/experts/[id]',

    LIBRARY: '/admin/library',
    LIBRARY_NEW: '/admin/library/new',
    LIBRARY_EDIT: '/admin/library/[id]',

    ANNOUNCEMENTS: '/admin/announcements',
    ANNOUNCEMENTS_NEW: '/admin/announcements/new',
    ANNOUNCEMENTS_EDIT: '/admin/announcements/[id]',

    // Form Management
    FORMS: '/admin/forms',
    FORMS_NEW: '/admin/forms/new',
    FORMS_EDIT: '/admin/forms/[id]',
    FORMS_SUBMISSIONS: '/admin/forms/[id]/submissions',

    // Bookings
    BOOKINGS: '/admin/bookings',
    BOOKINGS_VIEW: '/admin/bookings/[id]',

    // Analytics
    ANALYTICS: '/admin/analytics',

    // Settings
    SETTINGS: '/admin/settings',
    SETTINGS_GENERAL: '/admin/settings/general',
    SETTINGS_THEME: '/admin/settings/theme',
    SETTINGS_INTEGRATIONS: '/admin/settings/integrations',

    // Auth
    LOGIN: '/admin/login',
    LOGOUT: '/admin/logout',
};
