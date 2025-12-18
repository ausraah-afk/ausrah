import React, { useEffect, useRef, useState } from 'react';
import { BlockType } from './types';

interface SlashMenuProps {
    position: { top: number; left: number };
    onClose: () => void;
    onSelect: (type: BlockType) => void;
}

const MENU_ITEMS: { type: BlockType; label: string; icon: string; category: string }[] = [
    // Content
    { type: 'h1', label: 'عنوان كبير', icon: 'fa-heading', category: 'محتوى' },
    { type: 'h2', label: 'عنوان متوسط', icon: 'fa-heading', category: 'محتوى' },
    { type: 'paragraph', label: 'فقرة نصية', icon: 'fa-paragraph', category: 'محتوى' },
    { type: 'divider', label: 'فاصل', icon: 'fa-minus', category: 'محتوى' },

    // Inputs
    { type: 'text', label: 'نص قصير', icon: 'fa-font', category: 'إدخال' },
    { type: 'textarea', label: 'نص طويل', icon: 'fa-align-left', category: 'إدخال' },
    { type: 'email', label: 'بريد إلكتروني', icon: 'fa-envelope', category: 'إدخال' },
    { type: 'number', label: 'رقم', icon: 'fa-hashtag', category: 'إدخال' },
    { type: 'select', label: 'قائمة منسدلة', icon: 'fa-chevron-down', category: 'خيارات' },
    { type: 'checkbox', label: 'خيارات متعددة', icon: 'fa-check-square', category: 'خيارات' },
    { type: 'radio', label: 'خيار واحد', icon: 'fa-dot-circle', category: 'خيارات' },
    { type: 'date', label: 'تاريخ', icon: 'fa-calendar', category: 'إدخال' },
];

export default function SlashMenu({ position, onClose, onSelect }: SlashMenuProps) {
    const menuRef = useRef<HTMLDivElement>(null);
    const [search, setSearch] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);

    const filteredItems = MENU_ITEMS.filter(item =>
        item.label.includes(search) || item.type.includes(search)
    );

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                onClose();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [onClose]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIndex(prev => (prev + 1) % filteredItems.length);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (filteredItems[selectedIndex]) {
                    onSelect(filteredItems[selectedIndex].type);
                }
            } else if (e.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [filteredItems, selectedIndex, onSelect, onClose]);

    return (
        <div
            ref={menuRef}
            className="card shadow-lg border-0 position-fixed overflow-hidden"
            style={{
                top: position.top,
                left: position.left,
                width: '250px',
                zIndex: 1050,
                maxHeight: '300px',
            }}
        >
            <div className="p-2 border-bottom bg-light">
                <input
                    autoFocus
                    type="text"
                    className="form-control form-control-sm border-0 bg-transparent"
                    placeholder="بحث..."
                    value={search}
                    onChange={(e) => { setSearch(e.target.value); setSelectedIndex(0); }}
                />
            </div>
            <div className="list-group list-group-flush overflow-auto custom-scrollbar" style={{ maxHeight: '250px' }}>
                {filteredItems.map((item, index) => (
                    <button
                        key={item.type}
                        className={`list-group-item list-group-item-action d-flex align-items-center py-2 ${index === selectedIndex ? 'active' : ''}`}
                        onClick={() => onSelect(item.type)}
                        onMouseEnter={() => setSelectedIndex(index)}
                    >
                        <i className={`fas ${item.icon} me-3 ${index === selectedIndex ? 'text-white' : 'text-muted'}`} style={{ width: '20px' }}></i>
                        <span>{item.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
