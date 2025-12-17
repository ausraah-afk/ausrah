
"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import ExpertCard from '@/src/components/ExpertCard';

interface Expert {
    id: number;
    name: string;
    title: string;
    image_url: string; // Changed from image to match DB
    years_of_experience: string; // Fixed: was 'experience', now matches DB column
    // ... other fields
}

export default function ExpertsList({ initialExperts }: { initialExperts: Expert[] }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [generalSpecialization, setGeneralSpecialization] = useState('');
    const [experience, setExperience] = useState('');
    const [detailedSpecialization, setDetailedSpecialization] = useState('');
    const [gender, setGender] = useState('');

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    const filteredExperts = initialExperts.filter(expert => {
        const matchesSearch = expert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            expert.title.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesSearch;
    });

    return (
        <div>
            {/* Search Input */}
            <div className="input mb-5">
                <form>
                    <input
                        type="search"
                        name="search"
                        id="search"
                        placeholder="ابحث حسب الأسم, و التخصص"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </form>
            </div>

            {/* Filters */}
            <div className="filters mb-5">
                <div className="select">
                    <select
                        name="general-specialization"
                        id="general-specialization"
                        value={generalSpecialization}
                        onChange={(e) => setGeneralSpecialization(e.target.value)}
                    >
                        <option value="">اختر التخصص</option>
                        <optgroup label="التخصصات الرئيسية">
                            <option value="psychology">الطب النفسي</option>
                            <option value="family-counseling">الاستشارات الأسرية</option>
                            <option value="personal-development">التنمية الشخصية</option>
                            <option value="child-development">تطوير الطفل</option>
                            <option value="marriage-counseling">استشارات الزواج</option>
                        </optgroup>
                    </select>

                    <select
                        name="experience"
                        id="experience"
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                    >
                        <option value="">سنوات الخبرة</option>
                        <option value="1-2">1-2 سنوات</option>
                        <option value="3-5">3-5 سنوات</option>
                        <option value="6-10">6-10 سنوات</option>
                        <option value="11-15">11-15 سنة</option>
                        <option value="16-20">16-20 سنة</option>
                        <option value="20+">أكثر من 20 سنة</option>
                    </select>

                    <select
                        name="detailed-specialization"
                        id="detailed-specialization"
                        value={detailedSpecialization}
                        onChange={(e) => setDetailedSpecialization(e.target.value)}
                    >
                        <option value="">التخصص التفصيلي</option>
                        <optgroup label="الطب النفسي">
                            <option value="child-psychology">طب نفس الأطفال</option>
                            <option value="adult-psychology">طب نفس البالغين</option>
                            <option value="family-therapy">العلاج الأسري</option>
                        </optgroup>
                        <optgroup label="الاستشارات الأسرية">
                            <option value="marriage-counseling">استشارات الزواج</option>
                            <option value="parenting">تربية الأطفال</option>
                            <option value="family-conflicts">حل النزاعات الأسرية</option>
                        </optgroup>
                        <optgroup label="التنمية الشخصية">
                            <option value="life-coaching">التدريب الشخصي</option>
                            <option value="career-guidance">التوجيه المهني</option>
                            <option value="stress-management">إدارة الضغوط</option>
                        </optgroup>
                    </select>

                    <select
                        name="gender"
                        id="gender"
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                    >
                        <option value="">الجنس/ نوع الخدمة</option>
                        <optgroup label="الجنس">
                            <option value="male">ذكر</option>
                            <option value="female">أنثى</option>
                        </optgroup>
                        <optgroup label="نوع الخدمة">
                            <option value="online">أونلاين</option>
                            <option value="in-person">حضوري</option>
                        </optgroup>
                    </select>
                </div>
            </div>

            {/* Experts Grid */}
            <motion.div
                className="experts-box d-flex justify-content-center align-items-center flex-wrap gap-3"
                variants={container}
                initial="hidden"
                animate="show"
            >
                {filteredExperts.length > 0 ? (
                    filteredExperts.map(expert => (
                        <motion.div key={expert.id} variants={item}>
                            <ExpertCard
                                id={expert.id}
                                name={expert.name}
                                title={expert.title}
                                image={expert.image_url || '/images/1.png'} // Fixed property and fallback path
                                experience={expert.years_of_experience || 'غير محدد'} // Fixed column name
                            />
                        </motion.div>
                    ))
                ) : (
                    <div className="text-center py-5 w-100">
                        <h3 className="text-muted">لا يوجد خبراء مطابقين للبحث</h3>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
