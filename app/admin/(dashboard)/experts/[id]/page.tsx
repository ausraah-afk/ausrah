'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/src/lib/supabase';
import { useRouter, useParams } from 'next/navigation';
import ImageUpload from '@/src/components/admin/ImageUpload';

export default function EditExpertPage() {
    const router = useRouter();
    const params = useParams();
    const expertId = params.id as string;

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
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

    useEffect(() => {
        const fetchExpert = async () => {
            const { data, error } = await supabase
                .from('experts')
                .select('*')
                .eq('id', expertId)
                .single();

            if (data && !error) {
                setFormData(data);
            }
            setLoading(false);
        };

        fetchExpert();
    }, [expertId]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;

        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleImageChange = (field: string) => (url: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: url
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);

        const { error } = await supabase
            .from('experts')
            .update(formData)
            .eq('id', expertId);

        if (error) {
            alert('حدث خطأ أثناء التحديث: ' + error.message);
            setSaving(false);
        } else {
            router.push('/admin/experts');
        }
    };

    if (loading) {
        return (
            <div className="container-fluid">
                <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">جاري التحميل...</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container-fluid">
            <div className="row mb-4">
                <div className="col-12">
                    <h2 className="mb-1">تعديل بيانات الخبير</h2>
                    <p className="text-muted">{formData.name}</p>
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
                                    <ImageUpload
                                        value={formData.image_url}
                                        onChange={handleImageChange('image_url')}
                                        label="الصورة الشخصية"
                                        bucket="expert-images"
                                    />
                                </div>

                                <div className="mb-3">
                                    <ImageUpload
                                        value={formData.cover_image_url}
                                        onChange={handleImageChange('cover_image_url')}
                                        label="صورة الغلاف"
                                        bucket="expert-images"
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
                                disabled={saving}
                            >
                                {saving ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2"></span>
                                        جاري الحفظ...
                                    </>
                                ) : (
                                    <>
                                        <i className="fas fa-save me-2"></i>
                                        حفظ التغييرات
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
