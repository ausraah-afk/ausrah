import { Node, mergeAttributes } from '@tiptap/core'
import { ReactNodeViewRenderer, NodeViewWrapper } from '@tiptap/react'
import React from 'react'

const MultipleChoiceComponent = (props: any) => {
    const options = props.node.attrs.options || ['الخيار 1', 'الخيار 2'];

    const addOption = () => {
        const newOptions = [...options, `خيار ${options.length + 1}`];
        props.updateAttributes({ options: newOptions });
    };

    const updateOption = (index: number, value: string) => {
        const newOptions = [...options];
        newOptions[index] = value;
        props.updateAttributes({ options: newOptions });
    };

    const removeOption = (index: number) => {
        const newOptions = options.filter((_: any, i: number) => i !== index);
        props.updateAttributes({ options: newOptions });
    };

    return (
        <NodeViewWrapper className="form-block mb-3">
            <div className="d-flex flex-column gap-2">
                {options.map((opt: string, index: number) => (
                    <div key={index} className="d-flex align-items-center gap-2">
                        <i className="far fa-circle text-muted"></i>
                        <input
                            type="text"
                            className="form-control border-0 bg-light form-control-sm"
                            value={opt}
                            onChange={(e) => updateOption(index, e.target.value)}
                            placeholder={`خيار ${index + 1}`}
                        />
                        {options.length > 1 && (
                            <button onClick={() => removeOption(index)} className="btn btn-link text-muted p-0">
                                <i className="fas fa-times small"></i>
                            </button>
                        )}
                    </div>
                ))}
                <button onClick={addOption} className="btn btn-link text-decoration-none text-muted p-0 text-start w-fit">
                    + إضافة خيار
                </button>
            </div>
        </NodeViewWrapper>
    )
}

export default Node.create({
    name: 'multipleChoice',
    group: 'block',
    atom: true,

    addAttributes() {
        return {
            options: { default: ['الخيار 1', 'الخيار 2'] },
            required: { default: false }
        }
    },

    parseHTML() { return [{ tag: 'app-multiple-choice' }] },
    renderHTML({ HTMLAttributes }) { return ['app-multiple-choice', mergeAttributes(HTMLAttributes)] },
    addNodeView() { return ReactNodeViewRenderer(MultipleChoiceComponent) },
})
