'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { SiteSettings, UpdateSiteSettingsInput } from '@/src/types/database';

export default function SettingsPage() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [activeTab, setActiveTab] = useState('general');

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const { data, error } = await supabase.from('site_settings').select('*').single();
            if (error) throw error;
            setSettings(data);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!settings) return;
        setSaving(true);

        try {
            const { error } = await supabase.from('site_settings').update(settings).eq('id', settings.id);
            if (error) throw error;
            alert('تم الحفظ بنجاح');
        } catch (error: any) {
            alert(error.message || 'خطأ في الحفظ');
        } finally {
            setSaving(false);
        }
    };

    const update = (field: keyof SiteSettings, value: any) => {
        setSettings(prev => prev ? { ...prev, [field]: value } : null);
    };

    if (loading || !settings) {
        return <div className="text-center py-5"><div className="spinner-border"></div></div>;
    }

    return (
        <div>
            <div className="d-flex justify-content-between mb-4">
                <h3>إعدادات الموقع</h3>
                <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                    {saving ? 'جاري الحفظ...' : 'حفظ التغييرات'}
                </button>
            </div>

            <ul className="nav nav-tabs mb-4">
                <li className="nav-item">
                    <button className={`nav-link ${activeTab === 'general' ? 'active' : ''}`} onClick={() => setActiveTab('general')}>
                        عام
                    </button>
                </li>
                <li className="nav-item">
                    <button className={`nav-link ${activeTab === 'contact' ? 'active' : ''}`} onClick={() => setActiveTab('contact')}>
                        التواصل
                    </button>
                </li>
                <li className="nav-item">
                    <button className={`nav-link ${activeTab === 'social' ? 'active' : ''}`} onClick={() => setActiveTab('social')}>
                        وسائل التواصل
                    </button>
                </li>
                <li className="nav-item">
                    <button className={`nav-link ${activeTab === 'seo' ? 'active' : ''}`} onClick={() => setActiveTab('seo')}>
                        SEO
                    </button>
                </li>
            </ul>

            <div className="card shadow-sm border-0">
                <div className="card-body">
                    {activeTab === 'general' && (
                        <div>
                            <div className="mb-3">
                                <label className="form-label">اسم الموقع</label>
                                <input type="text" className="form-control" value={settings.site_name} onChange={(e) => update('site_name', e.target.value)} />
                            </div>
                            <div className="row">
                                <div className="col-md-4 mb-3">
                                    <label className="form-label">اللون الأساسي</label>
                                    <input type="color" className="form-control form-control-color" value={settings.primary_color} onChange={(e) => update('primary_color', e.target.value)} />
                                </div>
                                <div className="col-md-4 mb-3">
                                    <label className="form-label">اللون الثانوي</label>
                                    <input type="color" className="form-control form-control-color" value={settings.secondary_color} onChange={(e) => update('secondary_color', e.target.value)} />
                                </div>
                                <div className="col-md-4 mb-3">
                                    <label className="form-label">لون التمييز</label>
                                    <input type="color" className="form-control form-control-color" value={settings.accent_color} onChange={(e) => update('accent_color', e.target.value)} />
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'contact' && (
                        <div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">البريد الإلكتروني</label>
                                    <input type="email" className="form-control" value={settings.email || ''} onChange={(e) => update('email', e.target.value)} />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">رقم الواتساب</label>
                                    <input type="text" className="form-control" value={settings.whatsapp_number || ''} onChange={(e) => update('whatsapp_number', e.target.value)} />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">هاتف 1</label>
                                    <input type="text" className="form-control" value={settings.phone_primary || ''} onChange={(e) => update('phone_primary', e.target.value)} />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">هاتف 2</label>
                                    <input type="text" className="form-control" value={settings.phone_secondary || ''} onChange={(e) => update('phone_secondary', e.target.value)} />
                                </div>
                                <div className="col-12 mb-3">
                                    <label className="form-label">العنوان</label>
                                    <textarea className="form-control" rows={2} value={settings.address || ''} onChange={(e) => update('address', e.target.value)} />
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'social' && (
                        <div>
                            <div className="mb-3">
                                <label className="form-label">فيسبوك</label>
                                <input type="url" className="form-control" value={settings.facebook_url || ''} onChange={(e) => update('facebook_url', e.target.value)} />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">إنستاجرام</label>
                                <input type="url" className="form-control" value={settings.instagram_url || ''} onChange={(e) => update('instagram_url', e.target.value)} />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">تويتر</label>
                                <input type="url" className="form-control" value={settings.twitter_url || ''} onChange={(e) => update('twitter_url', e.target.value)} />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">لينكد إن</label>
                                <input type="url" className="form-control" value={settings.linkedin_url || ''} onChange={(e) => update('linkedin_url', e.target.value)} />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">يوتيوب</label>
                                <input type="url" className="form-control" value={settings.youtube_url || ''} onChange={(e) => update('youtube_url', e.target.value)} />
                            </div>
                        </div>
                    )}

                    {activeTab === 'seo' && (
                        <div>
                            <div className="mb-3">
                                <label className="form-label">عنوان الميتا</label>
                                <input type="text" className="form-control" value={settings.meta_title || ''} onChange={(e) => update('meta_title', e.target.value)} />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">وصف الميتا</label>
                                <textarea className="form-control" rows={3} value={settings.meta_description || ''} onChange={(e) => update('meta_description', e.target.value)} />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Google Analytics ID</label>
                                <input type="text" className="form-control" value={settings.google_analytics_id || ''} onChange={(e) => update('google_analytics_id', e.target.value)} />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Facebook Pixel ID</label>
                                <input type="text" className="form-control" value={settings.facebook_pixel_id || ''} onChange={(e) => update('facebook_pixel_id', e.target.value)} />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
