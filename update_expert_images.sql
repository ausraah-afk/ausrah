-- update_expert_images.sql
-- Run this script in your Supabase SQL Editor to update the expert images.

-- 1. Amira Hussein
UPDATE public.experts
SET image_url = '/images/cotsh-amira.jpg'
WHERE name LIKE '%أميرة حسين%';

-- 2. Mariam Samir
UPDATE public.experts
SET image_url = '/images/cotash marim sameir.png'
WHERE name LIKE '%مريم سمير%';

-- 3. Mohamed Harby
UPDATE public.experts
SET image_url = '/images/Dr Mohmed Harby.jpg'
WHERE name LIKE '%محمد حربي%';

-- 4. Omnia Mohamed
UPDATE public.experts
SET image_url = '/images/omnia Mohamed.png'
WHERE name LIKE '%أمنية محمد%';

-- Note: Other experts will use the default image if not matched above.
-- If you need to add more images, upload them to 'public/images' and add an UPDATE statement here.
