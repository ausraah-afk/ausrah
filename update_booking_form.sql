-- Migration to update booking form fields
-- This script updates the form fields for booking forms to include:
-- 1. Change session type from "أسرية" to "استشارة عائلية"
-- 2. Add age field
-- 3. Make "brief about the topic" field optional
-- 4. Add appointment date/time selection fields

-- Note: You need to identify the form_id for your booking form first
-- Run this query to find it: SELECT id, title FROM forms WHERE title LIKE '%حجز%' OR title LIKE '%booking%';

-- Example update for a booking form (replace 'YOUR_FORM_ID' with actual form ID)
-- This is a template - you'll need to run it from Supabase SQL editor or admin panel

/*
UPDATE forms 
SET fields = '[
  {
    "id": "client_name",
    "type": "text",
    "label": "الاسم الكامل",
    "required": true,
    "placeholder": "أدخل اسمك الكامل"
  },
  {
    "id": "phone",
    "type": "phone",
    "label": "رقم الهاتف",
    "required": true,
    "placeholder": "01234567890",
    "validation": {
      "exactLength": 11
    }
  },
  {
    "id": "email",
    "type": "email",
    "label": "البريد الإلكتروني",
    "required": true,
    "placeholder": "example@email.com"
  },
  {
    "id": "age",
    "type": "number",
    "label": "العمر",
    "required": true,
    "placeholder": "أدخل عمرك",
    "validation": {
      "min": 1,
      "max": 120
    }
  },
  {
    "id": "session_type",
    "type": "select",
    "label": "نوع الجلسة",
    "required": true,
    "options": [
      "استشارة عائلية",
      "استشارة فردية",
      "استشارة زوجية"
    ]
  },
  {
    "id": "appointment_date",
    "type": "date",
    "label": "تاريخ الموعد المفضل",
    "required": true,
    "helpText": "اختر التاريخ المناسب لك"
  },
  {
    "id": "appointment_time",
    "type": "select",
    "label": "وقت الموعد",
    "required": true,
    "options": [
      "10:00 صباحاً",
      "12:00 ظهراً",
      "2:00 مساءً",
      "4:00 مساءً",
      "6:00 مساءً",
      "8:00 مساءً"
    ]
  },
  {
    "id": "topic_brief",
    "type": "textarea",
    "label": "نبذة عن الموضوع (اختياري)",
    "required": false,
    "placeholder": "اكتب نبذة مختصرة عن الموضوع الذي تريد مناقشته..."
  }
]'::jsonb
WHERE id = 'YOUR_FORM_ID';
*/

-- Alternative: Create new booking form if none exists
-- Run this to create a new booking form with all required fields

/*
INSERT INTO forms (title, slug, description, fields, submit_button_text, success_message, status)
VALUES (
  'نموذج حجز جلسة استشارية',
  'booking-form',
  'املأ النموذج التالي لحجز جلسة استشارية مع أحد خبرائنا',
  '[
    {
      "id": "client_name",
      "type": "text",
      "label": "الاسم الكامل",
      "required": true,
      "placeholder": "أدخل اسمك الكامل"
    },
    {
      "id": "phone",
      "type": "phone",
      "label": "رقم الهاتف",
      "required": true,
      "placeholder": "01234567890",
      "validation": {
        "exactLength": 11
      }
    },
    {
      "id": "email",
      "type": "email",
      "label": "البريد الإلكتروني",
      "required": true,
      "placeholder": "example@email.com"
    },
    {
      "id": "age",
      "type": "number",
      "label": "العمر",
      "required": true,
      "placeholder": "أدخل عمرك"
    },
    {
      "id": "session_type",
      "type": "select",
      "label": "نوع الجلسة",
      "required": true,
      "options": [
        "استشارة عائلية",
        "استشارة فردية",
        "استشارة زوجية"
      ]
    },
    {
      "id": "appointment_date",
      "type": "date",
      "label": "تاريخ الموعد المفضل",
      "required": true,
      "helpText": "اختر التاريخ المناسب لك"
    },
    {
      "id": "appointment_time",
      "type": "select",
      "label": "وقت الموعد",
      "required": true,
      "options": [
        "10:00 صباحاً",
        "12:00 ظهراً",
        "2:00 مساءً",
        "4:00 مساءً",
        "6:00 مساءً",
        "8:00 مساءً"
      ]
    },
    {
      "id": "topic_brief",
      "type": "textarea",
      "label": "نبذة عن الموضوع (اختياري)",
      "required": false,
      "placeholder": "اكتب نبذة مختصرة عن الموضوع الذي تريد مناقشته..."
    }
  ]'::jsonb,
  'إرسال طلب الحجز',
  'شكراً لك! تم استلام طلب الحجز بنجاح. سيتم التواصل معك قريباً لتأكيد الموعد.',
  'active'
);
*/

-- Note: For appointment locking functionality (preventing double booking),
-- you'll need to create additional database structure:

-- 1. Create booked_appointments table
CREATE TABLE IF NOT EXISTS booked_appointments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    expert_id UUID REFERENCES experts(id),
    appointment_date DATE NOT NULL,
    appointment_time TEXT NOT NULL,
    booking_id UUID REFERENCES bookings(id),
    client_name TEXT,
    client_phone TEXT,
    status TEXT DEFAULT 'booked' CHECK (status IN ('booked', 'cancelled', 'completed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Add RLS policies
ALTER TABLE booked_appointments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow read access to booked appointments" ON booked_appointments
    FOR SELECT USING (true);

CREATE POLICY "Allow insert for authenticated users" ON booked_appointments
    FOR INSERT WITH CHECK (true);

-- 3. Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_booked_appointments_date_time 
    ON booked_appointments(appointment_date, appointment_time);

CREATE INDEX IF NOT EXISTS idx_booked_appointments_expert 
    ON booked_appointments(expert_id);

-- 4. Create function to check availability
CREATE OR REPLACE FUNCTION check_appointment_availability(
    p_date DATE,
    p_time TEXT,
    p_expert_id UUID DEFAULT NULL
)
RETURNS BOOLEAN AS $$
BEGIN
    IF p_expert_id IS NULL THEN
        RETURN NOT EXISTS (
            SELECT 1 FROM booked_appointments 
            WHERE appointment_date = p_date 
            AND appointment_time = p_time 
            AND status = 'booked'
        );
    ELSE
        RETURN NOT EXISTS (
            SELECT 1 FROM booked_appointments 
            WHERE appointment_date = p_date 
            AND appointment_time = p_time 
            AND expert_id = p_expert_id
            AND status = 'booked'
        );
    END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
