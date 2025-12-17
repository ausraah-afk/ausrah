'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { supabase } from '@/src/lib/supabase';
import ImageUpload from '@/src/components/admin/ImageUpload';
import RichTextEditor from '@/src/components/admin/RichTextEditor';
import { ContentType, LibraryItem, UpdateLibraryItemInput } from '@/src/types/database';

export default function EditLibraryItemPage() {
    const router = useRouter();
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [formData, setFormData] = useState<UpdateLibraryItemInput>({});
    const [tagInput, setTagInput] = useState('');

    useEffect(() => {
        if (id) fetchItem();
    }, [id]);

    const fetchItem = async () => {
        try {
            const { data, error } = await supabase
                .from('library_items')
                .select('*')
                .eq('id', id)
                .single();

            if (error) throw error;
            setFormData(data);
        } catch (error) {
            console.error('Error fetching item:', error);
            alert('خطأ في تحميل البيانات');
        } finally {
            setFetching(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { error } = await supabase
                .from('library_items')
                .update(formData)
                .eq('id', id);

            if (error) throw error;

            alert('تم التحديث بنجاح');
            router.push('/admin/library');
        } catch (error: any) {
            console.error('Error updating item:', error);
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

    if (fetching) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">جاري التحميل...</span>
                </div>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="mb-0">تعديل: {formData.title}</h3>
                <div>
                    <button
                        type="button"
                        className="btn btn-outline-secondary me-2"
                        onClick={() => router.back()}
                    >
                        إلغاء
                    </button>
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'جاري الحفظ...' : 'حفظ'}
                    </button>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-8">
                    <div className="card shadow-sm border-0 mb-4">
                        <div className="card-header bg-white"><h5 className="mb-0">المعلومات الأساسية</h5></div>
                        <div className="card-body">
                            <div className="mb-3">
                                <label className="form-label">العنوان</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={formData.title || ''}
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
                        </div>
                    </div>

                    {(formData.type === 'video' || formData.type === 'podcast') && (
                        <div className="card shadow-sm border-0 mb-4">
                            <div className="card-header bg-white"><h5 className="mb-0">رابط YouTube</h5></div>
                            <div className="card-body">
                                <input
                                    type="url"
                                    className="form-control"
                                    value={formData.youtube_url || ''}
                                    onChange={(e) => handleYouTubeUrlChange(e.target.value)}
                                />
                            </div>
                        </div>
                    )}

                    {formData.type === 'article' && (
                        <div className="card shadow-sm border-0 mb-4">
                            <div className="card-header bg-white"><h5 className="mb-0">المحتوى</h5></div>
                            <div className="card-body">
                                <RichTextEditor
                                    value={formData.content || ''}
                                    onChange={(value) => setFormData({ ...formData, content: value })}
                                />
                            </div>
                        </div>
                    )}

                    {(formData.type === 'workshop' || formData.type === 'event') && (
                        <div className="card shadow-sm border-0 mb-4">
                            <div className="card-header bg-white"><h5 className="mb-0">التفاصيل</h5></div>
                            <div className="card-body">
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">التاريخ</label>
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
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="col-lg-4">
                    <div className="card shadow-sm border-0 mb-4">
                        <div className="card-header bg-white"><h5 className="mb-0">الحالة</h5></div>
                        <div className="card-body">
                            <select
                                className="form-select mb-2"
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                            >
                                <option value="draft">مسودة</option>
                                <option value="published">منشور</option>
                                <option value="archived">مؤرشف</option>
                            </select>
                            <div className="form-check">
                                <input
                                    type="checkbox"
                                    className="form-check-input"
                                    id="featured"
                                    checked={formData.featured || false}
                                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                                />
                                <label className="form-check-label" htmlFor="featured">مميز</label>
                            </div>
                        </div>
                    </div>

                    <div className="card shadow-sm border-0 mb-4">
                        <div className="card-header bg-white"><h5 className="mb-0">الصورة</h5></div>
                        <div className="card-body">
                            <ImageUpload
                                value={formData.thumbnail_url || ''}
                                onChange={(url) => setFormData({ ...formData, thumbnail_url: url })}
                                label=""
                            />
                        </div>
                    </div>

                    <div className="card shadow-sm border-0">
                        <div className="card-header bg-white"><h5 className="mb-0">التصنيف</h5></div>
                        <div className="card-body">
                            <input
                                type="text"
                                className="form-control mb-2"
                                placeholder="الفئة"
                                value={formData.category || ''}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            />
                            <div className="input-group mb-2">
                                <input
                                    type="text"
                                    className="form-control"
                                    value={tagInput}
                                    onChange={(e) => setTagInput(e.target.value)}
                                    placeholder="وسم"
                                />
                                <button type="button" className="btn btn-sm btn-outline-secondary" onClick={addTag}>+</button>
                            </div>
                            <div className="d-flex flex-wrap gap-2">
                                {formData.tags?.map((tag) => (
                                    <span key={tag} className="badge bg-secondary">
                                        {tag}
                                        <button type="button" className="btn-close btn-close-white btn-sm ms-1" style={{ fontSize: '0.6rem' }} onClick={() => removeTag(tag)} />
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
}
