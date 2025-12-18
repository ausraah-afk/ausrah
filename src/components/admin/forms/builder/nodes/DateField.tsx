import { Node, mergeAttributes } from '@tiptap/core'
import { ReactNodeViewRenderer, NodeViewWrapper } from '@tiptap/react'
import React from 'react'

const DateComponent = (props: any) => {
    return (
        <NodeViewWrapper className="form-block mb-3">
            <div className="d-flex flex-column gap-2">
                <input
                    type="date"
                    className="form-control bg-white border"
                    disabled
                />
                <div className="text-muted small mt-1" contentEditable={false}>
                    نوع الحقل: تاريخ
                </div>
            </div>
        </NodeViewWrapper>
    )
}

export default Node.create({
    name: 'dateField',
    group: 'block',
    atom: true,

    addAttributes() {
        return {
            placeholder: { default: 'Select date...' },
            required: { default: false }
        }
    },

    parseHTML() { return [{ tag: 'app-date-field' }] },
    renderHTML({ HTMLAttributes }) { return ['app-date-field', mergeAttributes(HTMLAttributes)] },
    addNodeView() { return ReactNodeViewRenderer(DateComponent) },
})
