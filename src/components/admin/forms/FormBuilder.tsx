'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/src/lib/supabase';
import { FormBlock, BlockType } from './builder/types';
interface FormBuilderProps {
    initialData?: any;
}

export default function FormBuilder({ initialData }: FormBuilderProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [title, setTitle] = useState(initialData?.title || initialData?.name || 'نموذج بدون عنوان');
    const [fields, setFields] = useState<FormBlock[]>(initialData?.fields || initialData?.content?.fields || []);
    const [isTemplate, setIsTemplate] = useState(initialData?.is_template || false);

    const addField = (type: BlockType) => {
        const newField: FormBlock = {
            id: crypto.randomUUID(),
            type,
            label: type === 'paragraph' ? 'نص توضيحي جديد' : 'سؤال جديد',
            required: false,
            options: ['checkbox', 'radio', 'select'].includes(type) ? ['الخيار 1', 'الخيار 2'] : undefined,
            placeholder: ''
        };
        setFields([...fields, newField]);
    };

    const updateField = (id: string, updates: Partial<FormBlock>) => {
        setFields(fields.map(f => f.id === id ? { ...f, ...updates } : f));
    };

    const deleteField = (id: string) => {
        if (confirm('هل أنت متأكد من حذف هذا الحقل؟')) {
            setFields(fields.filter(f => f.id !== id));
        }
    };

    const moveField = (index: number, direction: 'up' | 'down') => {
        const newFields = [...fields];
        if (direction === 'up' && index > 0) {
            [newFields[index], newFields[index - 1]] = [newFields[index - 1], newFields[index]];
        } else if (direction === 'down' && index < newFields.length - 1) {
            [newFields[index], newFields[index + 1]] = [newFields[index + 1], newFields[index]];
        }
        setFields(newFields);
    };

    const handleOptionChange = (fieldId: string, optionIndex: number, value: string) => {
        const field = fields.find(f => f.id === fieldId);
        if (!field || !field.options) return;
        
        const newOptions = [...field.options];
        newOptions[optionIndex] = value;
        updateField(fieldId, { options: newOptions });
    };

    const addOption = (fieldId: string) => {
        const field = fields.find(f => f.id === fieldId);
        if (!field || !field.options) return;
        updateField(fieldId, { options: [...field.options, `خيار ${field.options.length + 1}`] });
    };

    const removeOption = (fieldId: string, optionIndex: number) => {
        const field = fields.find(f => f.id === fieldId);
        if (!field || !field.options) return;
        updateField(fieldId, { options: field.options.filter((_, i) => i !== optionIndex) });
    };

    const handleSave = async () => {
        if (!title.trim()) return alert('الرجاء كتابة عنوان للنموذج');
        setLoading(true);

        const formData = {
            name: title,
            title: title,
            fields: fields,
            is_template: isTemplate,
            updated_at: new Date().toISOString()
        };

        // If new form, add these
        if (!initialData?.id) {
            Object.assign(formData, {
                slug: title.toLowerCase().replace(/ /g, '-').slice(0, 50) + '-' + Math.floor(Math.random() * 1000)
            });
        }

        try {
            if (initialData?.id) {
                const { error } = await supabase.from('forms').update(formData).eq('id', initialData.id);
                if (error) throw error;
            } else {
                const { error } = await supabase.from('forms').insert([formData]);
                if (error) throw error;
            }
            router.push('/admin/forms');
            router.refresh();
        } catch (error: any) {
            console.error('Error saving:', error);
            alert('خطأ في الحفظ: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    // Helper to get icon for type
    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'text': return 'fa-font';
            case 'textarea': return 'fa-paragraph';
            case 'number': return 'fa-hashtag';
            case 'email': return 'fa-at';
            case 'date': return 'fa-calendar';
            case 'select': return 'fa-list-ul';
            case 'radio': return 'fa-dot-circle';
            case 'checkbox': return 'fa-check-square';
            case 'file': return 'fa-cloud-upload-alt';
            case 'phone': return 'fa-phone';
            default: return 'fa-question';
        }
    };

    const getTypeLabel = (type: string) => {
        switch (type) {
            case 'text': return 'نص قصير';
            case 'textarea': return 'نص طويل';
            case 'number': return 'رقم';
            case 'email': return 'بريد إلكتروني';
            case 'date': return 'تاريخ';
            case 'select': return 'قائمة منسدلة';
            case 'radio': return 'خيارات متعددة (Radio)';
            case 'checkbox': return 'مربعات اختيار (Checkbox)';
            case 'file': return 'رفع ملف';
            case 'phone': return 'رقم هاتف';
            default: return type;
        }
    };

    return (
        <div className="container-fluid bg-light min-vh-100 pb-5">
            {/* Top Bar */}
            <div className="sticky-top bg-white border-bottom px-4 py-3 d-flex justify-content-between align-items-center mb-4">
                <div className="d-flex align-items-center gap-3">
                    <button onClick={() => router.back()} className="btn btn-link text-dark p-0 me-2"><i className="fas fa-arrow-right"></i></button>
                    <h5 className="mb-0 fw-bold">منشئ النماذج</h5>
                </div>
                <div className="d-flex align-items-center gap-3">
                    <div className="form-check form-switch">
                        <input 
                            className="form-check-input" 
                            type="checkbox" 
                            id="isTemplateParams" 
                            checked={isTemplate} 
                            onChange={(e) => setIsTemplate(e.target.checked)} 
                        />
                        <label className="form-check-label small fw-bold" htmlFor="isTemplateParams">حفظ كقالب</label>
                    </div>
                    <button 
                        className="btn btn-primary px-4 rounded-pill fw-bold" 
                        onClick={handleSave}
                        disabled={loading}
                    >
                        {loading ? 'جاري الحفظ...' : 'حفظ ونشر'}
                    </button>
                </div>
            </div>

            <div className="container" style={{ maxWidth: '800px' }}>
                {/* Title Section */}
                <div className="card border-top-primary border-4 shadow-sm mb-4">
                    <div className="card-body p-4">
                        <input
                            type="text"
                            className="form-control form-control-lg border-0 fs-1 fw-bold px-0 mb-2"
                            placeholder="عنوان النموذج"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            style={{ boxShadow: 'none' }}
                        />
                        <input
                            type="text"
                            className="form-control border-0 px-0 text-muted"
                            placeholder="وصف النموذج (اختياري)"
                            style={{ boxShadow: 'none' }}
                        />
                    </div>
                </div>

                {/* Fields List */}
                <div className="d-flex flex-column gap-3 mb-5">
                    {fields.map((field, index) => (
                        <div key={field.id} className="card shadow-sm border-start-primary-hover transition-all group-hover">
                            <div className="card-body p-4">
                                <div className="row g-3">
                                    {/* Label & Type */}
                                    <div className="col-md-8">
                                        <input
                                            type="text"
                                            className="form-control bg-light border-0 fw-bold mb-3"
                                            value={field.label}
                                            onChange={(e) => updateField(field.id, { label: e.target.value })}
                                            placeholder="اكتب السؤال هنا"
                                        />
                                    </div>
                                    <div className="col-md-4">
                                        <div className="input-group">
                                            <span className="input-group-text bg-white"><i className={`fas ${getTypeIcon(field.type)}`}></i></span>
                                            <select 
                                                className="form-select bg-white"
                                                value={field.type}
                                                onChange={(e) => updateField(field.id, { type: e.target.value as BlockType })}
                                            >
                                                <option value="text">نص قصير</option>
                                                <option value="textarea">نص طويل</option>
                                                <option value="number">رقم</option>
                                                <option value="email">بريد إلكتروني</option>
                                                <option value="date">تاريخ</option>
                                                <option value="select">قائمة منسدلة</option>
                                                <option value="radio">خيارات (Radio)</option>
                                                <option value="checkbox">مربعات (Checkbox)</option>
                                                <option value="phone">رقم هاتف</option>
                                                <option value="file">رفع ملف</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* Options Editor (if applicable) */}
                                    {['select', 'radio', 'checkbox'].includes(field.type) && (
                                        <div className="col-12 ps-4">
                                            <div className="d-flex flex-column gap-2">
                                                {field.options?.map((opt, i) => (
                                                    <div key={i} className="d-flex align-items-center gap-2">
                                                        <i className={`far ${field.type === 'radio' ? 'fa-circle' : field.type === 'checkbox' ? 'fa-square' : 'fa-list'} text-muted`}></i>
                                                        <input 
                                                            type="text" 
                                                            className="form-control form-control-sm border-bottom border-0 rounded-0"
                                                            value={opt}
                                                            onChange={(e) => handleOptionChange(field.id, i, e.target.value)}
                                                        />
                                                        {field.options!.length > 1 && (
                                                            <button onClick={() => removeOption(field.id, i)} className="btn btn-sm text-muted"><i className="fas fa-times"></i></button>
                                                        )}
                                                    </div>
                                                ))}
                                                <button onClick={() => addOption(field.id)} className="btn btn-link btn-sm text-decoration-none text-muted w-fit">
                                                    + إضافة خيار
                                                </button>
                                            </div>
                                        </div>
                                    )}

                                    {/* Footer Actions */}
                                    <div className="col-12 d-flex justify-content-end align-items-center gap-3 mt-3 pt-3 border-top">
                                        <div className="form-check form-switch cursor-pointer">
                                            <input 
                                                className="form-check-input" 
                                                type="checkbox" 
                                                id={`req-${field.id}`}
                                                checked={field.required}
                                                onChange={(e) => updateField(field.id, { required: e.target.checked })}
                                            />
                                            <label className="form-check-label small" htmlFor={`req-${field.id}`}>مطلوب</label>
                                        </div>
                                        <div className="vr mx-2"></div>
                                        <button onClick={() => deleteField(field.id)} className="btn btn-light btn-sm rounded-circle text-danger" title="حذف"><i className="fas fa-trash-alt"></i></button>
                                        <div className="d-flex gap-1">
                                            <button onClick={() => moveField(index, 'up')} disabled={index === 0} className="btn btn-light btn-sm rounded-circle" title="لأعلى"><i className="fas fa-arrow-up"></i></button>
                                            <button onClick={() => moveField(index, 'down')} disabled={index === fields.length - 1} className="btn btn-light btn-sm rounded-circle" title="لأسفل"><i className="fas fa-arrow-down"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Add Field Bar */}
                <div className="bg-white p-3 rounded-4 shadow-lg sticky-bottom mb-4 d-flex justify-content-center gap-2 animate-slide-up" style={{ bottom: '2rem' }}>
                    <button onClick={() => addField('text')} className="btn btn-light btn-sm d-flex flex-column align-items-center gap-1 px-3 py-2" title="إضافة نص">
                        <i className="fas fa-font text-primary"></i> <span className="small">نص</span>
                    </button>
                    <button onClick={() => addField('textarea')} className="btn btn-light btn-sm d-flex flex-column align-items-center gap-1 px-3 py-2" title="إضافة نص طويل">
                        <i className="fas fa-paragraph text-primary"></i> <span className="small">فقرة</span>
                    </button>
                    <button onClick={() => addField('radio')} className="btn btn-light btn-sm d-flex flex-column align-items-center gap-1 px-3 py-2" title="خيارات متعددة">
                        <i className="fas fa-dot-circle text-primary"></i> <span className="small">خيارات</span>
                    </button>
                    <button onClick={() => addField('checkbox')} className="btn btn-light btn-sm d-flex flex-column align-items-center gap-1 px-3 py-2" title="مربعات اختيار">
                        <i className="fas fa-check-square text-primary"></i> <span className="small">مربعات</span>
                    </button>
                    <button onClick={() => addField('select')} className="btn btn-light btn-sm d-flex flex-column align-items-center gap-1 px-3 py-2" title="قائمة منسدلة">
                        <i className="fas fa-list-ul text-primary"></i> <span className="small">قائمة</span>
                    </button>
                    <div className="vr mx-1"></div>
                    <button onClick={() => addField('phone')} className="btn btn-light btn-sm d-flex flex-column align-items-center gap-1 px-3 py-2" title="رقم هاتف">
                        <i className="fas fa-phone text-success"></i> <span className="small">هاتف</span>
                    </button>
                    <button onClick={() => addField('date')} className="btn btn-light btn-sm d-flex flex-column align-items-center gap-1 px-3 py-2" title="تاريخ">
                        <i className="fas fa-calendar text-secondary"></i> <span className="small">تاريخ</span>
                    </button>
                    <button onClick={() => addField('file')} className="btn btn-light btn-sm d-flex flex-column align-items-center gap-1 px-3 py-2" title="رفع ملف">
                        <i className="fas fa-cloud-upload-alt text-secondary"></i> <span className="small">ملف</span>
                    </button>
                </div>
            </div>

            <style jsx>{`
                .border-top-primary { border-top-color: #0d6efd !important; }
                .border-start-primary-hover:hover { border-left: 4px solid #0d6efd !important; }
                .w-fit { width: fit-content; }
                .cursor-pointer { cursor: pointer; }
                .animate-slide-up { animation: slideUp 0.3s ease-out; }
                @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
            `}</style>
        </div>
    );
}
