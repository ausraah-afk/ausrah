import { Node, mergeAttributes } from '@tiptap/core'
import { ReactNodeViewRenderer, NodeViewWrapper } from '@tiptap/react'
import React from 'react'

const FileUploadComponent = (props: any) => {
    return (
        <NodeViewWrapper className="form-block mb-3">
            <div className="d-flex flex-column gap-2">
                <div className="text-muted small mb-1" contentEditable={false}>
                    نوع الحقل: رفع ملف
                </div>
                <div className="border rounded p-4 text-center bg-light text-muted border-dashed">
                    <i className="fas fa-cloud-upload-alt fa-2x mb-2"></i>
                    <p className="mb-0 small">اضغط لرفع ملف (معاينة)</p>
                </div>
            </div>
            <style jsx>{`
        .border-dashed { border-style: dashed !important; }
      `}</style>
        </NodeViewWrapper>
    )
}

export default Node.create({
    name: 'fileUpload',
    group: 'block',
    atom: true,

    addAttributes() {
        return {
            allowedTypes: { default: '*' },
            maxSize: { default: 5 }, // MB
            required: { default: false }
        }
    },

    parseHTML() { return [{ tag: 'app-file-upload' }] },
    renderHTML({ HTMLAttributes }) { return ['app-file-upload', mergeAttributes(HTMLAttributes)] },
    addNodeView() { return ReactNodeViewRenderer(FileUploadComponent) },
})
