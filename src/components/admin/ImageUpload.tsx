'use client';

import { useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import Image from 'next/image';

interface ImageUploadProps {
    value: string;
    onChange: (url: string) => void;
    label: string;
    bucket?: string;
}

export default function ImageUpload({ value, onChange, label, bucket = 'expert-images' }: ImageUploadProps) {
    const [uploading, setUploading] = useState(false);
    const [preview, setPreview] = useState<string>(value);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        try {
            setUploading(true);

            if (!e.target.files || e.target.files.length === 0) {
                return;
            }

            const file = e.target.files[0];
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
            const filePath = `${fileName}`;

            // Upload to Supabase Storage
            const { error: uploadError } = await supabase.storage
                .from(bucket)
                .upload(filePath, file);

            if (uploadError) {
                throw uploadError;
            }

            // Get public URL
            const { data } = supabase.storage
                .from(bucket)
                .getPublicUrl(filePath);

            const publicUrl = data.publicUrl;
            setPreview(publicUrl);
            onChange(publicUrl);
        } catch (error) {
            alert('خطأ في رفع الصورة!');
            console.error(error);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div>
            <label className="form-label">{label}</label>

            {preview && (
                <div className="mb-3">
                    <Image
                        src={preview}
                        alt="Preview"
                        width={200}
                        height={200}
                        className="rounded"
                        style={{ objectFit: 'cover' }}
                    />
                </div>
            )}

            <input
                type="file"
                className="form-control"
                accept="image/*"
                onChange={handleUpload}
                disabled={uploading}
            />

            {uploading && (
                <div className="mt-2">
                    <div className="spinner-border spinner-border-sm me-2" role="status">
                        <span className="visually-hidden">جاري الرفع...</span>
                    </div>
                    <span className="text-muted">جاري رفع الصورة...</span>
                </div>
            )}

            {!uploading && preview && (
                <button
                    type="button"
                    className="btn btn-sm btn-outline-danger mt-2"
                    onClick={() => {
                        setPreview('');
                        onChange('');
                    }}
                >
                    <i className="fas fa-trash me-1"></i>
                    حذف الصورة
                </button>
            )}
        </div>
    );
}
