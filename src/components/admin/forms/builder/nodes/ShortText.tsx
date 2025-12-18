import { Node, mergeAttributes } from '@tiptap/core'
import { ReactNodeViewRenderer, NodeViewWrapper } from '@tiptap/react'
import React from 'react'

const ShortTextComponent = (props: any) => {
    return (
        <NodeViewWrapper className="form-block mb-3">
            <div className="d-flex flex-column gap-2">
                {/* In Tally, the "Question" is separate text. The Input Block is just the input.
             BUT, for data structure, it's better to bind them.
             Let's implement a clean Input component.
         */}
                <input
                    type="text"
                    className="form-control bg-white border"
                    placeholder={props.node.attrs.placeholder}
                    disabled
                />
                <div className="text-muted small mt-1" contentEditable={false}>
                    نوع الحقل: نص قصير
                </div>
            </div>
        </NodeViewWrapper>
    )
}

export default Node.create({
    name: 'shortText',
    group: 'block',
    atom: true,

    addAttributes() {
        return {
            placeholder: { default: 'أدخل إجابتك هنا...' },
            label: { default: '' },
            required: { default: false }
        }
    },

    parseHTML() { return [{ tag: 'app-short-text' }] },
    renderHTML({ HTMLAttributes }) { return ['app-short-text', mergeAttributes(HTMLAttributes)] },
    addNodeView() { return ReactNodeViewRenderer(ShortTextComponent) },
})
