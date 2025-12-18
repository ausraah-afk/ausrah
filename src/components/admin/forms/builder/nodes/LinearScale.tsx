import { Node, mergeAttributes } from '@tiptap/core'
import { ReactNodeViewRenderer, NodeViewWrapper } from '@tiptap/react'
import React from 'react'

const LinearScaleComponent = (props: any) => {
    const min = props.node.attrs.min;
    const max = props.node.attrs.max;

    // Generate array from min to max
    const range = Array.from({ length: max - min + 1 }, (_, i) => min + i);

    return (
        <NodeViewWrapper className="form-block mb-3">
            <div className="d-flex flex-column gap-2">
                <div className="d-flex align-items-center justify-content-between text-muted small mb-2" contentEditable={false}>
                    <span>مقياس خطي (Linear Scale)</span>
                    <div className="d-flex gap-2">
                        <label>من: <input type="number" className="form-control form-control-sm d-inline-block w-auto py-0 px-1" value={min} onChange={e => props.updateAttributes({ min: parseInt(e.target.value) })} /></label>
                        <label>إلى: <input type="number" className="form-control form-control-sm d-inline-block w-auto py-0 px-1" value={max} onChange={e => props.updateAttributes({ max: parseInt(e.target.value) })} /></label>
                    </div>
                </div>

                <div className="d-flex justify-content-between align-items-center bg-light p-3 rounded">
                    {range.map((val) => (
                        <div key={val} className="d-flex flex-column align-items-center gap-1">
                            <span className="small text-muted">{val}</span>
                            <input type="radio" name={`preview_${props.node.id}`} disabled className="form-check-input" />
                        </div>
                    ))}
                </div>
                <div className="d-flex justify-content-between px-1">
                    <input type="text" className="form-control form-control-sm border-0 bg-transparent text-start w-25" placeholder="تسمية (اختياري)" />
                    <input type="text" className="form-control form-control-sm border-0 bg-transparent text-end w-25" placeholder="تسمية (اختياري)" />
                </div>
            </div>
        </NodeViewWrapper>
    )
}

export default Node.create({
    name: 'linearScale',
    group: 'block',
    atom: true,

    addAttributes() {
        return {
            min: { default: 1 },
            max: { default: 5 },
            minLabel: { default: '' },
            maxLabel: { default: '' },
            required: { default: false }
        }
    },

    parseHTML() { return [{ tag: 'app-linear-scale' }] },
    renderHTML({ HTMLAttributes }) { return ['app-linear-scale', mergeAttributes(HTMLAttributes)] },
    addNodeView() { return ReactNodeViewRenderer(LinearScaleComponent) },
})
