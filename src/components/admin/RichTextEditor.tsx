'use client';

interface RichTextEditorProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    readOnly?: boolean;
}

export default function RichTextEditor({
    value,
    onChange,
    placeholder = 'اكتب المحتوى هنا...',
    readOnly = false,
}: RichTextEditorProps) {
    return (
        <div className="rich-text-editor">
            <div className="border rounded bg-light p-2 mb-2">
                <div className="btn-toolbar" role="toolbar">
                    <div className="btn-group btn-group-sm me-2">
                        <button type="button" className="btn btn-outline-secondary" title="عريض" disabled>
                            <i className="fas fa-bold"></i>
                        </button>
                        <button type="button" className="btn btn-outline-secondary" title="مائل" disabled>
                            <i className="fas fa-italic"></i>
                        </button>
                        <button type="button" className="btn btn-outline-secondary" title="تحته خط" disabled>
                            <i className="fas fa-underline"></i>
                        </button>
                    </div>
                    <div className="btn-group btn-group-sm me-2">
                        <button type="button" className="btn btn-outline-secondary" title="قائمة" disabled>
                            <i className="fas fa-list-ul"></i>
                        </button>
                        <button type="button" className="btn btn-outline-secondary" title="قائمة مرقمة" disabled>
                            <i className="fas fa-list-ol"></i>
                        </button>
                    </div>
                    <div className="btn-group btn-group-sm">
                        <button type="button" className="btn btn-outline-secondary" title="رابط" disabled>
                            <i className="fas fa-link"></i>
                        </button>
                        <button type="button" className="btn btn-outline-secondary" title="صورة" disabled>
                            <i className="fas fa-image"></i>
                        </button>
                    </div>
                </div>
                <small className="text-muted d-block mt-2">
                    <i className="fas fa-info-circle me-1"></i>
                    استخدم HTML مباشرة للتنسيق: &lt;p&gt;، &lt;strong&gt;، &lt;em&gt;، &lt;ul&gt;، &lt;li&gt;، &lt;a&gt;
                </small>
            </div>

            <textarea
                className="form-control font-monospace"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                readOnly={readOnly}
                rows={15}
                style={{
                    fontSize: '14px',
                    direction: 'rtl',
                    resize: 'vertical'
                }}
            />
        </div>
    );
}
