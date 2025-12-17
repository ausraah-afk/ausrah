'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase } from '@/src/lib/supabase';
import ImageUpload from '@/src/components/admin/ImageUpload';
import RichTextEditor from '@/src/components/admin/RichTextEditor';
import { ContentType, CreateLibraryItemInput } from '@/src/types/database';

export default function NewLibraryItemPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const typeParam = searchParams.get('type') as ContentType;

    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<CreateLibraryItemInput>({
        title: '',
        description: '',
        thumbnail_url: '',
        type: typeParam || 'video',
        status: 'draft',
        tags: [],
        category: '',
        featured: false,
        display_order: 0,
        is_registration_open: false,
    });

    const [tagInput, setTagInput] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Generate slug from title
            const slug = formData.title
                .toLowerCase()
                .replace(/\s+/g, '-')
                .replace(/[^\w\-أ-ي]/g, '');

            const { error } = await supabase
                .from('library_items')
                .insert([{ ...formData, slug }]);

            if (error) throw error;

            alert('تم الحفظ بنجاح');
            router.push('/admin/library');
        } catch (error: any) {
            console.error('Error creating library item:', error);
            alert(error.message || 'خطأ في الحفظ');
        } finally {
            setLoading(false);
        }
    };

    const extractYouTubeId = (url: string) => {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return match && match[2].length === 11 ? match[2] : null;
    };

    const handleYouTubeUrlChange = (url: string) => {
        const videoId = extractYouTubeId(url);
        setFormData({
            ...formData,
            youtube_url: url,
            youtube_id: videoId || undefined,
            thumbnail_url: videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : formData.thumbnail_url,
        });
    };

    const addTag = () => {
        if (tagInput.trim() && !formData.tags?.includes(tagInput.trim())) {
            setFormData({
                ...formData,
                tags: [...(formData.tags || []), tagInput.trim()],
            });
            setTagInput('');
        }
    };

    const removeTag = (tag: string) => {
        setFormData({
            ...formData,
            tags: formData.tags?.filter(t => t !== tag) || [],
        });
    };

    const getTypeIcon = (type: ContentType) => {
        const icons: Record<ContentType, string> = {
            video: 'fa-video',
            podcast: 'fa-podcast',
            article: 'fa-file-alt',
            workshop: 'fa-chalkboard-teacher',
            event: 'fa-calendar-alt',
        };
        return icons[type];
    };

    const getTypeName = (type: ContentType) => {
        const names: Record<ContentType, string> = {
            video: 'فيديو',
            podcast: 'بودكاست',
            article: 'مقال',
            workshop: 'ورشة عمل',
            event: 'حدث',
        };
        return names[type];
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="mb-0">
                        <i className={`fas ${getTypeIcon(formData.type)} me-2`}></i>
                        إضافة {getTypeName(formData.type)} جديد
                    </h3>
                </div>
                <div>
                    <button
                        type="button"
                        className="btn btn-outline-secondary me-2"
                        onClick={() => router.back()}
                    >
                        إلغاء
                    </button>
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="spinner-border spinner-border-sm me-2"></span>
                                جاري الحفظ...
                            </>
                        ) : (
                            <>
                                <i className="fas fa-save me-2"></i>
                                حفظ
                            </>
                        )}
                    </button>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-8">
                    {/* Basic Info */}
                    <div className="card shadow-sm border-0 mb-4">
                        <div className="card-header bg-white">
                            <h5 className="mb-0">المعلومات الأساسية</h5>
                        </div>
                        <div className="card-body">
                            <div className="mb-3">
                                <label className="form-label">العنوان *</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">الوصف</label>
                                <textarea
                                    className="form-control"
                                    rows={3}
                                    value={formData.description || ''}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">النوع</label>
                                <select
                                    className="form-select"
                                    value={formData.type}
                                    onChange={(e) => setFormData({ ...formData, type: e.target.value as ContentType })}
                                >
                                    <option value="video">فيديو</option>
                                    <option value="podcast">بودكاست</option>
                                    <option value="article">مقال</option>
                                    <option value="workshop">ورشة عمل</option>
                                    <option value="event">حدث</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Type-Specific Fields */}
                    {(formData.type === 'video' || formData.type === 'podcast') && (
                        <div className="card shadow-sm border-0 mb-4">
                            <div className="card-header bg-white">
                                <h5 className="mb-0">رابط YouTube</h5>
                            </div>
                            <div className="card-body">
                                <div className="mb-3">
                                    <label className="form-label">رابط الفيديو/البودكاست</label>
                                    <input
                                        type="url"
                                        className="form-control"
                                        placeholder="https://www.youtube.com/watch?v=..."
                                        value={formData.youtube_url || ''}
                                        onChange={(e) => handleYouTubeUrlChange(e.target.value)}
                                    />
                                    {formData.youtube_id && (
                                        <div className="mt-2">
                                            <small className="text-success">
                                                <i className="fas fa-check me-1"></i>
                                                تم التعرف على الفيديو: {formData.youtube_id}
                                            </small>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {formData.type === 'article' && (
                        <div className="card shadow-sm border-0 mb-4">
                            <div className="card-header bg-white">
                                <h5 className="mb-0">محتوى المقال</h5>
                            </div>
                            <div className="card-body">
                                <RichTextEditor
                                    value={formData.content || ''}
                                    onChange={(value) => setFormData({ ...formData, content: value })}
                                    placeholder="اكتب محتوى المقال هنا..."
                                />
                            </div>
                        </div>
                    )}

                    {(formData.type === 'workshop' || formData.type === 'event') && (
                        <div className="card shadow-sm border-0 mb-4">
                            <div className="card-header bg-white">
                                <h5 className="mb-0">تفاصيل {formData.type === 'workshop' ? 'الورشة' : 'الحدث'}</h5>
                            </div>
                            <div className="card-body">
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">تاريخ {formData.type === 'workshop' ? 'الورشة' : 'الحدث'}</label>
                                        <input
                                            type="datetime-local"
                                            className="form-control"
                                            value={formData.event_date ? new Date(formData.event_date).toISOString().slice(0, 16) : ''}
                                            onChange={(e) => setFormData({ ...formData, event_date: e.target.value })}
                                        />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">المكان</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={formData.event_location || ''}
                                            onChange={(e) => setFormData({ ...formData, event_location: e.target.value })}
                                            placeholder="أونلاين أو عنوان المكان"
                                        />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">الحد الأقصى للحضور</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            value={formData.max_attendees || ''}
                                            onChange={(e) => setFormData({ ...formData, max_attendees: parseInt(e.target.value) || undefined })}
                                        />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">رابط التسجيل</label>
                                        <input
                                            type="url"
                                            className="form-control"
                                            value={formData.registration_url || ''}
                                            onChange={(e) => setFormData({ ...formData, registration_url: e.target.value })}
                                        />
                                    </div>
                                    <div className="col-12">
                                        <div className="form-check">
                                            <input
                                                type="checkbox"
                                                className="form-check-input"
                                                id="registrationOpen"
                                                checked={formData.is_registration_open}
                                                onChange={(e) => setFormData({ ...formData, is_registration_open: e.target.checked })}
                                            />
                                            <label className="form-check-label" htmlFor="registrationOpen">
                                                التسجيل مفتوح
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="col-lg-4">
                    {/* Publishing */}
                    <div className="card shadow-sm border-0 mb-4">
                        <div className="card-header bg-white">
                            <h5 className="mb-0">النشر</h5>
                        </div>
                        <div className="card-body">
                            <div className="mb-3">
                                <label className="form-label">الحالة</label>
                                <select
                                    className="form-select"
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                                >
                                    <option value="draft">مسودة</option>
                                    <option value="published">منشور</option>
                                    <option value="archived">مؤرشف</option>
                                </select>
                            </div>

                            <div className="mb-3">
                                <div className="form-check">
                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        id="featured"
                                        checked={formData.featured}
                                        onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                                    />
                                    <label className="form-check-label" htmlFor="featured">
                                        محتوى مميز
                                    </label>
                                </div>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">ترتيب العرض</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    value={formData.display_order}
                                    onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Thumbnail */}
                    <div className="card shadow-sm border-0 mb-4">
                        <div className="card-header bg-white">
                            <h5 className="mb-0">الصورة المصغرة</h5>
                        </div>
                        <div className="card-body">
                            <ImageUpload
                                value={formData.thumbnail_url || ''}
                                onChange={(url) => setFormData({ ...formData, thumbnail_url: url })}
                                label=""
                                bucket="images"
                            />
                        </div>
                    </div>

                    {/* Tags & Category */}
                    <div className="card shadow-sm border-0 mb-4">
                        <div className="card-header bg-white">
                            <h5 className="mb-0">التصنيف</h5>
                        </div>
                        <div className="card-body">
                            <div className="mb-3">
                                <label className="form-label">الفئة</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={formData.category || ''}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    placeholder="مثال: تربية، زواج، نفسية"
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">الوسوم</label>
                                <div className="input-group mb-2">
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={tagInput}
                                        onChange={(e) => setTagInput(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                                        placeholder="أضف وسم"
                                    />
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        onClick={addTag}
                                    >
                                        <i className="fas fa-plus"></i>
                                    </button>
                                </div>
                                <div className="d-flex flex-wrap gap-2">
                                    {formData.tags?.map((tag) => (
                                        <span key={tag} className="badge bg-secondary">
                                            {tag}
                                            <button
                                                type="button"
                                                className="btn-close btn-close-white btn-sm ms-2"
                                                style={{ fontSize: '0.6rem' }}
                                                onClick={() => removeTag(tag)}
                                            />
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
}
