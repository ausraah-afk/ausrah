'use client';

import { useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { useRouter } from 'next/navigation';

export default function NewExpertPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        title: '',
        bio: '',
        story: '',
        years_of_experience: '',
        specialization: '',
        detailed_specialization: '',
        image_url: '',
        cover_image_url: '',
        whatsapp_number: '',
        email: '',
        is_active: true,
        available_for_online: true,
        available_for_in_person: false,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;

        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Generate slug from name
        const slug = formData.name
            .toLowerCase()
            .replace(/\s+/g, '-')
            .replace(/[^\w\-]+/g, '');

        const { error } = await supabase
            .from('experts')
            .insert([{ ...formData, slug }]);

        if (error) {
            alert('حدث خطأ أثناء إضافة الخبير: ' + error.message);
            setLoading(false);
        } else {
            router.push('/admin/experts');
        }
    };

    return (
        <div className="container-fluid">
            <div className="row mb-4">
                <div className="col-12">
                    <h2 className="mb-1">إضافة خبير جديد</h2>
                    <p className="text-muted">أدخل معلومات الخبير</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-lg-8">
                        <div className="card border-0 shadow-sm mb-4">
                            <div className="card-header bg-white">
                                <h5 className="mb-0">المعلومات الأساسية</h5>
                            </div>
                            <div className="card-body">
                                <div className="mb-3">
                                    <label className="form-label">الاسم *</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">المسمى الوظيفي *</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        required
                                        placeholder="مثال: استشاري أسري"
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">نبذة مختصرة</label>
                                    <textarea
                                        className="form-control"
                                        name="bio"
                                        value={formData.bio}
                                        onChange={handleChange}
                                        rows={3}
                                        placeholder="نبذة مختصرة عن الخبير"
                                    ></textarea>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">القصة الكاملة</label>
                                    <textarea
                                        className="form-control"
                                        name="story"
                                        value={formData.story}
                                        onChange={handleChange}
                                        rows={5}
                                        placeholder="القصة التفصيلية للخبير"
                                    ></textarea>
                                </div>
                            </div>
                        </div>

                        <div className="card border-0 shadow-sm mb-4">
                            <div className="card-header bg-white">
                                <h5 className="mb-0">التفاصيل المهنية</h5>
                            </div>
                            <div className="card-body">
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">سنوات الخبرة</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="years_of_experience"
                                            value={formData.years_of_experience}
                                            onChange={handleChange}
                                            placeholder="مثال: 15-11"
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">التخصص</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="specialization"
                                            value={formData.specialization}
                                            onChange={handleChange}
                                            placeholder="مثال: اختصاص أسري"
                                        />
                                    </div>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">التخصص التفصيلي</label>
                                    <textarea
                                        className="form-control"
                                        name="detailed_specialization"
                                        value={formData.detailed_specialization}
                                        onChange={handleChange}
                                        rows={2}
                                    ></textarea>
                                </div>
                            </div>
                        </div>

                        <div className="card border-0 shadow-sm mb-4">
                            <div className="card-header bg-white">
                                <h5 className="mb-0">معلومات الاتصال</h5>
                            </div>
                            <div className="card-body">
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">رقم الواتساب</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="whatsapp_number"
                                            value={formData.whatsapp_number}
                                            onChange={handleChange}
                                            placeholder="201234567890"
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">البريد الإلكتروني</label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-4">
                        <div className="card border-0 shadow-sm mb-4">
                            <div className="card-header bg-white">
                                <h5 className="mb-0">الصور</h5>
                            </div>
                            <div className="card-body">
                                <div className="mb-3">
                                    <label className="form-label">رابط الصورة الشخصية</label>
                                    <input
                                        type="url"
                                        className="form-control"
                                        name="image_url"
                                        value={formData.image_url}
                                        onChange={handleChange}
                                        placeholder="https://..."
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">رابط صورة الغلاف</label>
                                    <input
                                        type="url"
                                        className="form-control"
                                        name="cover_image_url"
                                        value={formData.cover_image_url}
                                        onChange={handleChange}
                                        placeholder="https://..."
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="card border-0 shadow-sm mb-4">
                            <div className="card-header bg-white">
                                <h5 className="mb-0">الإعدادات</h5>
                            </div>
                            <div className="card-body">
                                <div className="form-check mb-3">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        name="is_active"
                                        checked={formData.is_active}
                                        onChange={handleChange}
                                        id="is_active"
                                    />
                                    <label className="form-check-label" htmlFor="is_active">
                                        نشط (يظهر في الموقع)
                                    </label>
                                </div>

                                <div className="form-check mb-3">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        name="available_for_online"
                                        checked={formData.available_for_online}
                                        onChange={handleChange}
                                        id="available_for_online"
                                    />
                                    <label className="form-check-label" htmlFor="available_for_online">
                                        متاح للجلسات الأونلاين
                                    </label>
                                </div>

                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        name="available_for_in_person"
                                        checked={formData.available_for_in_person}
                                        onChange={handleChange}
                                        id="available_for_in_person"
                                    />
                                    <label className="form-check-label" htmlFor="available_for_in_person">
                                        متاح للجلسات الشخصية
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div className="d-grid gap-2">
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
                                        حفظ الخبير
                                    </>
                                )}
                            </button>
                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() => router.back()}
                            >
                                إلغاء
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
