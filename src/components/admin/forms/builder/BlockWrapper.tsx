import React, { useRef } from 'react';
import { FormBlock } from './types';

interface BlockWrapperProps {
    block: FormBlock;
    isActive: boolean;
    index: number;
    children: React.ReactNode;
    onFocus: () => void;
    onDelete: () => void;
    onDuplicate: () => void;
    onMoveUp: () => void;
    onMoveDown: () => void;
    addBlockAfter: () => void;
}

export default function BlockWrapper({
    block,
    isActive,
    children,
    onFocus,
    onDelete,
    onDuplicate,
    onMoveUp,
    onMoveDown,
    addBlockAfter
}: BlockWrapperProps) {

    return (
        <div
            className={`position-relative group mb-2 d-flex align-items-start ${isActive ? 'active-block' : ''}`}
            onMouseEnter={() => { /* Potential hover state logic if needed via JS, or rely on CSS .group:hover */ }}
            style={{ transition: 'all 0.2s ease' }}
        >
            {/* Drag Handle & Actions (Visible on Hover / Active) */}
            <div
                className={`position-absolute d-flex align-items-center gap-1 action-handle`}
                style={{
                    right: '-40px', // RTL position (outside main content)
                    top: '8px',
                    opacity: isActive ? 1 : 0, // Show when active
                    transition: 'opacity 0.2s',
                    cursor: 'grab'
                }}
            >
                {/* Six dots drag handle */}
                <div
                    className="p-1 text-muted"
                    title="Drag to move (Coming soon)"
                    style={{ cursor: 'grab' }}
                >
                    <i className="fas fa-grip-vertical"></i>
                </div>

                {/* Quick Actions Dropdown implementation would go here, for now simple buttons */}
                <div className="btn-group btn-group-sm opacity-0 group-hover-opacity" style={{ transition: 'opacity 0.2s' }}>
                    <button onClick={onDuplicate} className="btn btn-light btn-sm text-secondary" title="تكرار"><i className="fas fa-copy"></i></button>
                    <button onClick={onDelete} className="btn btn-light btn-sm text-danger" title="حذف"><i className="fas fa-trash"></i></button>
                    <button onClick={onMoveUp} className="btn btn-light btn-sm text-secondary" title="تحريك لأعلى"><i className="fas fa-arrow-up"></i></button>
                    <button onClick={onMoveDown} className="btn btn-light btn-sm text-secondary" title="تحريك لأأسفل"><i className="fas fa-arrow-down"></i></button>
                </div>
            </div>

            {/* Main Content Area */}
            <div
                className="flex-grow-1 position-relative"
                onClick={onFocus}
            >
                {/* Plus Button (Tally style left side trigger) - Optional
                <button 
                    className="position-absolute start-0 translate-middle-x btn btn-sm btn-light rounded-circle shadow-sm opacity-0 group-hover-opacity"
                    style={{ top: '50%', left: '-20px', zIndex: 10 }}
                    onClick={(e) => { e.stopPropagation(); addBlockAfter(); }}
                >
                    <i className="fas fa-plus small"></i>
                </button> 
                */}

                {children}

            </div>

            <style jsx>{`
                .group:hover .action-handle { opacity: 1 !important; }
                .group:hover .group-hover-opacity { opacity: 1 !important; }
            `}</style>
        </div>
    );
}
