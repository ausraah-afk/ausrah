'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/src/lib/supabase';
import { CreateAnnouncementInput, AnnouncementType, AnnouncementPosition } from '@/src/types/database';
import ImageUpload from '@/src/components/admin/ImageUpload';

export default function NewAnnouncementPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<CreateAnnouncementInput>({
        title: '',
        message: '',
        type: 'top_bar',
        background_color: '#008695',
        text_color: '#ffffff',
        position: ['global'],
        priority: 0,
        is_dismissible: true,
        show_once_per_session: false,
        is_active: true,
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { error } = await supabase.from('announcements').insert([formData]);
            if (error) throw error;
            alert('تم الحفظ بنجاح');
            router.push('/admin/announcements');
        } catch (error: any) {
            alert(error.message || 'خطأ في الحفظ');
        } finally {
            setLoading(false);
        }
    };

    const positions: AnnouncementPosition[] = ['global', 'home', 'library', 'experts', 'about', 'contact'];
    const types: AnnouncementType[] = ['top_bar', 'banner', 'modal', 'sidebar'];

    return (
        <form onSubmit={handleSubmit}>
            <div className="d-flex justify-content-between mb-4">
                <h3>إضافة إعلان جديد</h3>
                <div>
                    <button type="button" className="btn btn-outline-secondary me-2" onClick={() => router.back()}>إلغاء</button>
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'جاري الحفظ...' : 'حفظ'}
                    </button>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-8">
                    <div className="card shadow-sm border-0 mb-4">
                        <div className="card-header bg-white"><h5 className="mb-0">المحتوى</h5></div>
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
                                <label className="form-label">الرسالة *</label>
                                <textarea
                                    className="form-control"
                                    rows={3}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">نص الزر</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.button_text || ''}
                                        onChange={(e) => setFormData({ ...formData, button_text: e.target.value })}
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">رابط الزر</label>
                                    <input
                                        type="url"
                                        className="form-control"
                                        value={formData.button_url || ''}
                                        onChange={(e) => setFormData({ ...formData, button_url: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card shadow-sm border-0 mb-4">
                        <div className="card-header bg-white"><h5 className="mb-0">التصميم</h5></div>
                        <div className="card-body">
                            <div className="row">
                                <div className="col-md-4 mb-3">
                                    <label className="form-label">لون الخلفية</label>
                                    <input
                                        type="color"
                                        className="form-control form-control-color"
                                        value={formData.background_color}
                                        onChange={(e) => setFormData({ ...formData, background_color: e.target.value })}
                                    />
                                </div>
                                <div className="col-md-4 mb-3">
                                    <label className="form-label">لون النص</label>
                                    <input
                                        type="color"
                                        className="form-control form-control-color"
                                        value={formData.text_color}
                                        onChange={(e) => setFormData({ ...formData, text_color: e.target.value })}
                                    />
                                </div>
                                <div className="col-md-4 mb-3">
                                    <label className="form-label">أيقونة (FontAwesome)</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="fas fa-info-circle"
                                        value={formData.icon || ''}
                                        onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="p-3 rounded" style={{ backgroundColor: formData.background_color, color: formData.text_color }}>
                                <div className="d-flex align-items-center">
                                    {formData.icon && <i className={`${formData.icon} me-2`}></i>}
                                    <div>
                                        <strong>{formData.title || 'معاينة العنوان'}</strong>
                                        <div className="small">{formData.message || 'معاينة الرسالة'}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="card shadow-sm border-0 mb-4">
                        <div className="card-header bg-white"><h5 className="mb-0">الإعدادات</h5></div>
                        <div className="card-body">
                            <div className="mb-3">
                                <label className="form-label">النوع</label>
                                <select className="form-select" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value as AnnouncementType })}>
                                    {types.map(t => <option key={t} value={t}>{t}</option>)}
                                </select>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">الأولوية</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    value={formData.priority}
                                    onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) || 0 })}
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">المواقع</label>
                                {positions.map((pos) => (
                                    <div key={pos} className="form-check">
                                        <input
                                            type="checkbox"
                                            className="form-check-input"
                                            id={pos}
                                            checked={formData.position.includes(pos)}
                                            onChange={(e) => {
                                                if (e.target.checked) {
                                                    setFormData({ ...formData, position: [...formData.position, pos] });
                                                } else {
                                                    setFormData({ ...formData, position: formData.position.filter(p => p !== pos) });
                                                }
                                            }}
                                        />
                                        <label className="form-check-label" htmlFor={pos}>{pos}</label>
                                    </div>
                                ))}
                            </div>
                            <div className="form-check mb-2">
                                <input
                                    type="checkbox"
                                    className="form-check-input"
                                    id="dismissible"
                                    checked={formData.is_dismissible}
                                    onChange={(e) => setFormData({ ...formData, is_dismissible: e.target.checked })}
                                />
                                <label className="form-check-label" htmlFor="dismissible">قابل للإغلاق</label>
                            </div>
                            <div className="form-check mb-2">
                                <input
                                    type="checkbox"
                                    className="form-check-input"
                                    id="showOnce"
                                    checked={formData.show_once_per_session}
                                    onChange={(e) => setFormData({ ...formData, show_once_per_session: e.target.checked })}
                                />
                                <label className="form-check-label" htmlFor="showOnce">عرض مرة واحدة</label>
                            </div>
                            <div className="form-check">
                                <input
                                    type="checkbox"
                                    className="form-check-input"
                                    id="active"
                                    checked={formData.is_active}
                                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                                />
                                <label className="form-check-label" htmlFor="active">نشط</label>
                            </div>
                        </div>
                    </div>

                    <div className="card shadow-sm border-0 mb-4">
                        <div className="card-header bg-white"><h5 className="mb-0">الجدولة</h5></div>
                        <div className="card-body">
                            <div className="mb-3">
                                <label className="form-label">تاريخ البدء</label>
                                <input
                                    type="datetime-local"
                                    className="form-control"
                                    value={formData.start_date ? new Date(formData.start_date).toISOString().slice(0, 16) : ''}
                                    onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">تاريخ الانتهاء</label>
                                <input
                                    type="datetime-local"
                                    className="form-control"
                                    value={formData.end_date ? new Date(formData.end_date).toISOString().slice(0, 16) : ''}
                                    onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="card shadow-sm border-0">
                        <div className="card-header bg-white"><h5 className="mb-0">الصورة</h5></div>
                        <div className="card-body">
                            <ImageUpload
                                value={formData.image_url || ''}
                                onChange={(url) => setFormData({ ...formData, image_url: url })}
                                label=""
                            />
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
}
