"use client";

import { useState } from 'react';
import Image from 'next/image';

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) {
            newErrors.name = 'الاسم مطلوب';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'البريد الإلكتروني مطلوب';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'البريد الإلكتروني غير صحيح';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'رقم الهاتف مطلوب';
        } else if (!/^[0-9+\s-]+$/.test(formData.phone)) {
            newErrors.phone = 'رقم الهاتف غير صحيح';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'الرسالة مطلوبة';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (validateForm()) {
            // Create WhatsApp message
            const message = `الاسم: ${formData.name}\nالبريد الإلكتروني: ${formData.email}\nرقم الهاتف: ${formData.phone}\n\nالرسالة:\n${formData.message}`;
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/201503675298?text=${encodedMessage}`;

            // Open WhatsApp
            window.open(whatsappUrl, '_blank');

            // Reset form
            setFormData({ name: '', email: '', phone: '', message: '' });
            setErrors({});
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    return (
        <form onSubmit={handleSubmit} className="contact-form">
            <div className="mb-4">
                <label htmlFor="name" className="form-label">الاسم *</label>
                <input
                    type="text"
                    className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="أدخل اسمك الكامل"
                />
                {errors.name && <div className="invalid-feedback d-block">{errors.name}</div>}
            </div>

            <div className="mb-4">
                <label htmlFor="email" className="form-label">البريد الإلكتروني *</label>
                <input
                    type="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                />
                {errors.email && <div className="invalid-feedback d-block">{errors.email}</div>}
            </div>

            <div className="mb-4">
                <label htmlFor="phone" className="form-label">رقم الهاتف *</label>
                <input
                    type="tel"
                    className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+20 1234567890"
                />
                {errors.phone && <div className="invalid-feedback d-block">{errors.phone}</div>}
            </div>

            <div className="mb-4">
                <label htmlFor="message" className="form-label">الرسالة *</label>
                <textarea
                    className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="اكتب رسالتك هنا..."
                ></textarea>
                {errors.message && <div className="invalid-feedback d-block">{errors.message}</div>}
            </div>

            <button type="submit" className="btn btn-hero-one w-100">
                إرسال الرسالة
            </button>
        </form>
    );
}
