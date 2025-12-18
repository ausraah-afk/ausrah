'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { supabase } from '@/src/lib/supabase';
import { FormBlock } from '@/src/components/admin/forms/builder/types';

export default function PublicFormClient({ form }: { form: any }) {
    const searchParams = useSearchParams();
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    
    // The content is now stored directly in 'fields' column
    const fields: FormBlock[] = form.fields || [];

    // Initialize answers from URL params if available
    const [answers, setAnswers] = useState<Record<string, any>>(() => {
        const initial: Record<string, any> = {};
        fields.forEach(field => {
            const paramValue = searchParams.get(field.id);
            if (paramValue) {
                initial[field.id] = paramValue;
            }
        });
        return initial;
    });

    // Effect to update answers if URL params change (or client-side navigation)
    useEffect(() => {
        const updates: Record<string, any> = {};
        let hasUpdates = false;
        
        fields.forEach(field => {
            const paramValue = searchParams.get(field.id);
            if (paramValue && answers[field.id] !== paramValue) {
                updates[field.id] = paramValue;
                hasUpdates = true;
            }
        });

        if (hasUpdates) {
            setAnswers(prev => ({ ...prev, ...updates }));
        }
    }, [searchParams, fields]);

    const handleInputChange = (fieldId: string, value: any) => {
        setAnswers(prev => ({
            ...prev,
            [fieldId]: value
        }));
    };

    const handleCheckboxChange = (fieldId: string, option: string, checked: boolean) => {
        const current = (answers[fieldId] as string[]) || [];
        if (checked) {
            handleInputChange(fieldId, [...current, option]);
        } else {
            handleInputChange(fieldId, current.filter(item => item !== option));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        // Basic Validation
        const missingRequired = fields.filter(f => f.required && !answers[f.id] && f.type !== 'checkbox');
        // Checkbox validation is trickier (empty array)
        const missingCheckbox = fields.filter(f => f.required && f.type === 'checkbox' && (!answers[f.id] || answers[f.id].length === 0));
        
        if (missingRequired.length > 0 || missingCheckbox.length > 0) {
            setError('يرجى ملء جميع الحقول المطلوبة.');
            // Scroll logic...
            return;
        }

        // Phone Validation
        const invalidPhones = fields.filter(f => 
            f.type === 'phone' && 
            f.validation?.exactLength && 
            answers[f.id] && 
            answers[f.id].length !== f.validation.exactLength
        );

        if (invalidPhones.length > 0) {
            setError(`رقم الهاتف في "${invalidPhones[0].label}" يجب أن يتكون من ${invalidPhones[0].validation?.exactLength} رقم.`);
            return;
        }

        setLoading(true);
        setError('');

        try {
            const submission = {
                form_id: form.id,
                data: answers,
                user_agent: navigator.userAgent,
                status: 'new'
            };

            const { error: submitError } = await supabase
                .from('form_submissions')
                .insert([submission]);

            if (submitError) throw submitError;
            setSubmitted(true);
        } catch (err: any) {
            console.error('Submission error:', err);
            setError(`Error: ${err.message} \n Details: ${JSON.stringify(err)}`);
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <div className="card shadow-sm border-0 mb-4 rounded-4 text-center p-5 animate-fade-in">
                <div className="mb-4 text-success">
                    <i className="fas fa-check-circle fa-5x"></i>
                </div>
                <h2 className="fw-bold mb-3">شكراً لك!</h2>
                <p className="text-muted fs-5">{form.success_message || 'تم إرسال ردك بنجاح.'}</p>
                <button onClick={() => window.location.reload()} className="btn btn-outline-primary rounded-pill px-4 mt-4">
                    إرسال رد آخر
                </button>
            </div>
        );
    }

    const renderField = (field: FormBlock) => {
        const isError = error && field.required && (!answers[field.id] || (field.type === 'checkbox' && answers[field.id]?.length === 0));

        return (
            <div key={field.id} id={`field-${field.id}`} className={`mb-4 card shadow-sm border-0 ${isError ? 'border-danger border-start border-3' : ''}`}>
                <div className="card-body p-4">
                    <label className="form-label fw-bold mb-2 d-block">
                        {field.label}
                        {field.required && <span className="text-danger ms-1">*</span>}
                    </label>
                    {field.helpText && <p className="text-muted small mb-3">{field.helpText}</p>}

                    {/* Render Input Based on Type */}
                    {(() => {
                        switch (field.type) {
                            case 'text':
                            case 'email':
                            case 'number':
                            case 'date':
                            case 'file':
                                return (
                                    <input
                                        type={field.type === 'file' ? 'file' : field.type}
                                        className={`form-control form-control-lg bg-light border-0 ${isError ? 'is-invalid' : ''}`}
                                        placeholder={field.placeholder || 'إجابتك...'}
                                        required={field.required}
                                        value={field.type !== 'file' ? (answers[field.id] || '') : undefined}
                                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                                    />
                                );

                            case 'phone':
                                return (
                                    <input
                                        type="tel"
                                        className={`form-control form-control-lg bg-light border-0 ${isError ? 'is-invalid' : ''}`}
                                        placeholder={field.placeholder || 'رقم الهاتف...'}
                                        required={field.required}
                                        value={answers[field.id] || ''}
                                        maxLength={field.validation?.exactLength}
                                        onChange={(e) => {
                                            const val = e.target.value.replace(/\D/g, ''); // Allow only numbers
                                            handleInputChange(field.id, val);
                                        }}
                                        dir="ltr" // Better for phone numbers
                                    />
                                );
                            
                            case 'textarea':
                                return (
                                    <textarea
                                        className={`form-control bg-light border-0 ${isError ? 'is-invalid' : ''}`}
                                        rows={4}
                                        placeholder={field.placeholder || 'إجابتك...'}
                                        required={field.required}
                                        value={answers[field.id] || ''}
                                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                                    ></textarea>
                                );

                            case 'select':
                                return (
                                    <select
                                        className={`form-select form-select-lg bg-light border-0 ${isError ? 'is-invalid' : ''}`}
                                        value={answers[field.id] || ''}
                                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                                        required={field.required}
                                    >
                                        <option value="" disabled>اختر من القائمة...</option>
                                        {field.options?.map((opt, idx) => (
                                            <option key={idx} value={opt}>{opt}</option>
                                        ))}
                                    </select>
                                );

                            case 'radio':
                                return (
                                    <div className="d-flex flex-column gap-2">
                                        {field.options?.map((opt, idx) => (
                                            <div key={idx} className="form-check">
                                                <input
                                                    className="form-check-input"
                                                    type="radio"
                                                    name={field.id}
                                                    id={`${field.id}-${idx}`}
                                                    checked={answers[field.id] === opt}
                                                    onChange={() => handleInputChange(field.id, opt)}
                                                />
                                                <label className="form-check-label" htmlFor={`${field.id}-${idx}`}>
                                                    {opt}
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                );

                            case 'checkbox':
                                return (
                                    <div className="d-flex flex-column gap-2">
                                        {field.options?.map((opt, idx) => (
                                            <div key={idx} className="form-check">
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    id={`${field.id}-${idx}`}
                                                    checked={(answers[field.id] || []).includes(opt)}
                                                    onChange={(e) => handleCheckboxChange(field.id, opt, e.target.checked)}
                                                />
                                                <label className="form-check-label" htmlFor={`${field.id}-${idx}`}>
                                                    {opt}
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                );
                            
                            default: // Fallback for paragraph or unknown
                                return field.type === 'paragraph' ? (
                                    <p className="text-muted">{field.label}</p> // Label acts as content for paragraph type
                                ) : <div className="text-danger">نوع حقل غير معروف: {field.type}</div>;
                        }
                    })()}
                </div>
            </div>
        );
    };

    return (
        <form onSubmit={handleSubmit} className="public-form-renderer py-4">
            {fields.length > 0 ? (
                fields.map((field) => renderField(field))
            ) : (
                <div className="text-center py-5 text-muted">
                    <p>هذا النموذج لا يحتوي على أسئلة بعد.</p>
                </div>
            )}

            {error && (
                <div className="alert alert-danger rounded-3 mb-4" role="alert">
                    <i className="fas fa-exclamation-circle me-3"></i>
                    {error}
                </div>
            )}

            <div className="mt-5 d-flex justify-content-end">
                <button 
                    type="submit" 
                    className="btn btn-dark btn-lg rounded-pill px-5 py-3 shadow-lg hover-up" 
                    disabled={loading || fields.length === 0}
                >
                    {loading ? (
                        <span className="spinner-border spinner-border-sm me-2"></span>
                    ) : (form.submit_button_text || 'إرسال')}
                </button>
            </div>

            <style jsx>{`
                .hover-up:hover { transform: translateY(-3px); }
                .animate-fade-in { animation: fadeIn 0.5s ease; }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
            `}</style>
        </form>
    );
}
