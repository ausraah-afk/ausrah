// Database Types - Auto-generated from Supabase Schema
// These types match the tables defined in migration_complete_cms.sql

export type ContentType = 'video' | 'podcast' | 'article' | 'workshop' | 'event';
export type ContentStatus = 'draft' | 'published' | 'archived';
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';
export type FormStatus = 'active' | 'inactive' | 'archived';
export type SubmissionStatus = 'new' | 'read' | 'archived' | 'spam';
export type AnnouncementType = 'top_bar' | 'banner' | 'modal' | 'sidebar';
export type AnnouncementPosition = 'global' | 'home' | 'library' | 'experts' | 'about' | 'contact';
export type InteractionType =
    | 'button_click'
    | 'form_start'
    | 'form_submit'
    | 'video_play'
    | 'video_complete'
    | 'download'
    | 'whatsapp_click'
    | 'social_click'
    | 'booking_attempt';

// ============================================================
// Database Tables
// ============================================================

export interface Expert {
    id: string;
    name: string;
    title: string;
    bio?: string;
    story?: string;
    image_url?: string;
    cover_image_url?: string;
    years_of_experience?: string;
    specialization?: string;
    detailed_specialization?: string;
    certifications?: string[];
    is_active: boolean;
    available_for_online: boolean;
    available_for_in_person: boolean;
    session_price?: number;
    session_duration?: number;
    whatsapp_number?: string;
    email?: string;
    slug?: string;
    meta_description?: string;
    display_order: number;
    created_at: string;
    updated_at: string;
    created_by?: string;
}

export interface LibraryItem {
    id: string;
    title: string;
    description?: string;
    thumbnail_url?: string;
    type: ContentType;
    status: ContentStatus;
    youtube_url?: string;
    youtube_id?: string;
    duration?: number;
    content?: string;
    event_date?: string;
    event_location?: string;
    registration_url?: string;
    max_attendees?: number;
    current_attendees: number;
    is_registration_open: boolean;
    tags?: string[];
    category?: string;
    view_count: number;
    like_count: number;
    share_count: number;
    slug?: string;
    meta_description?: string;
    published_at?: string;
    featured: boolean;
    display_order: number;
    created_at: string;
    updated_at: string;
    created_by?: string;
}

export interface Announcement {
    id: string;
    title: string;
    message: string;
    button_text?: string;
    button_url?: string;
    type: AnnouncementType;
    background_color: string;
    text_color: string;
    icon?: string;
    position: AnnouncementPosition[];
    priority: number;
    is_dismissible: boolean;
    show_once_per_session: boolean;
    image_url?: string;
    start_date?: string;
    end_date?: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
    created_by?: string;
}

export interface FormField {
    id: string;
    type: 'text' | 'email' | 'phone' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'number' | 'date';
    label: string;
    required: boolean;
    placeholder?: string;
    validation?: string;
    options?: string[]; // for select, radio, checkbox
    defaultValue?: string;
}

export interface Form {
    id: string;
    name: string;
    title: string;
    description?: string;
    fields: FormField[];
    status: FormStatus;
    submit_button_text: string;
    success_message: string;
    redirect_url?: string;
    send_email_notification: boolean;
    notification_email?: string;
    auto_reply_enabled: boolean;
    auto_reply_template?: string;
    sync_to_notion: boolean;
    notion_database_id?: string;
    submission_count: number;
    completion_rate: number;
    slug?: string;
    created_at: string;
    updated_at: string;
    created_by?: string;
}

export interface FormSubmission {
    id: string;
    form_id: string;
    data: Record<string, any>;
    user_email?: string;
    user_phone?: string;
    user_ip?: string;
    user_agent?: string;
    status: SubmissionStatus;
    tags?: string[];
    notes?: string;
    assigned_to?: string;
    synced_to_notion: boolean;
    notion_page_id?: string;
    synced_at?: string;
    notion_error?: string;
    submitted_at: string;
    read_at?: string;
    read_by?: string;
}

export interface Booking {
    id: string;
    expert_id?: string;
    client_name: string;
    client_email: string;
    client_phone: string;
    client_message?: string;
    session_type: 'online' | 'in_person';
    preferred_date?: string;
    preferred_time?: string;
    confirmed_datetime?: string;
    status: BookingStatus;
    admin_notes?: string;
    cancellation_reason?: string;
    amount?: number;
    payment_status?: string;
    payment_reference?: string;
    payment_method?: string;
    confirmation_sent: boolean;
    reminder_sent: boolean;
    created_at: string;
    updated_at: string;
    confirmed_at?: string;
    completed_at?: string;
    cancelled_at?: string;
}

export interface SiteSettings {
    id: string;
    site_name: string;
    logo_url?: string;
    favicon_url?: string;
    primary_color: string;
    secondary_color: string;
    accent_color: string;
    email?: string;
    phone_primary?: string;
    phone_secondary?: string;
    whatsapp_number?: string;
    address?: string;
    google_maps_embed?: string;
    facebook_url?: string;
    instagram_url?: string;
    twitter_url?: string;
    linkedin_url?: string;
    youtube_url?: string;
    working_hours?: Record<string, { open?: string; close?: string; closed: boolean }>;
    meta_title?: string;
    meta_description?: string;
    meta_keywords?: string[];
    google_analytics_id?: string;
    facebook_pixel_id?: string;
    notion_token?: string;
    notion_database_id?: string;
    updated_at: string;
    updated_by?: string;
}

export interface PageView {
    id: string;
    page_url: string;
    page_title?: string;
    referrer?: string;
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    session_id: string;
    visitor_id: string;
    user_id?: string;
    user_agent?: string;
    device_type?: string;
    browser?: string;
    browser_version?: string;
    os?: string;
    os_version?: string;
    ip_address?: string;
    country?: string;
    city?: string;
    time_on_page?: number;
    scroll_depth?: number;
    viewed_at: string;
}

export interface UserInteraction {
    id: string;
    type: InteractionType;
    element_id?: string;
    element_label?: string;
    page_url: string;
    session_id: string;
    visitor_id: string;
    user_id?: string;
    metadata?: Record<string, any>;
    created_at: string;
}

export interface PageSection {
    id: string;
    page: string;
    section_key: string;
    content_ar?: string;
    content_en?: string;
    metadata?: Record<string, any>;
    display_order: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

// ============================================================
// Utility Types for Forms
// ============================================================

export interface CreateExpertInput extends Omit<Expert, 'id' | 'created_at' | 'updated_at'> { }
export interface UpdateExpertInput extends Partial<CreateExpertInput> { }

export interface CreateLibraryItemInput extends Omit<LibraryItem, 'id' | 'created_at' | 'updated_at' | 'view_count' | 'like_count' | 'share_count' | 'current_attendees'> { }
export interface UpdateLibraryItemInput extends Partial<CreateLibraryItemInput> { }

export interface CreateAnnouncementInput extends Omit<Announcement, 'id' | 'created_at' | 'updated_at'> { }
export interface UpdateAnnouncementInput extends Partial<CreateAnnouncementInput> { }

export interface CreateFormInput extends Omit<Form, 'id' | 'created_at' | 'updated_at' | 'submission_count' | 'completion_rate'> { }
export interface UpdateFormInput extends Partial<CreateFormInput> { }

export interface UpdateBookingInput extends Partial<Omit<Booking, 'id' | 'created_at' | 'updated_at' | 'submitted_at'>> { }

export interface UpdateSiteSettingsInput extends Partial<Omit<SiteSettings, 'id' | 'updated_at'>> { }
