import { Extension } from '@tiptap/core'
import Suggestion from '@tiptap/suggestion'
import { ReactRenderer } from '@tiptap/react'
import tippy from 'tippy.js'
import CommandList from './CommandList'

const SlashCommand = Extension.create({
    name: 'slashCommand',

    addOptions() {
        return {
            suggestion: {
                char: '/',
                command: ({ editor, range, props }: any) => {
                    props.command({ editor, range })
                },
            },
        }
    },

    addProseMirrorPlugins() {
        return [
            Suggestion({
                editor: this.editor,
                ...this.options.suggestion,
            }),
        ]
    },
})

export const getSuggestionItems = (query: string) => {
    return [
        {
            title: 'نص عادي',
            icon: 'fa-paragraph',
            command: ({ editor, range }: any) => {
                editor.chain().focus().deleteRange(range).setNode('paragraph').run()
            },
        },
        {
            title: 'عنوان كبير H1',
            icon: 'fa-heading',
            command: ({ editor, range }: any) => {
                editor.chain().focus().deleteRange(range).setNode('heading', { level: 1 }).run()
            },
        },
        {
            title: 'عنوان متوسط H2',
            icon: 'fa-heading',
            command: ({ editor, range }: any) => {
                editor.chain().focus().deleteRange(range).setNode('heading', { level: 2 }).run()
            },
        },
        {
            title: 'قائمة نقطية',
            icon: 'fa-list-ul',
            command: ({ editor, range }: any) => {
                editor.chain().focus().deleteRange(range).toggleBulletList().run()
            },
        },
        {
            title: 'نص قصير',
            icon: 'fa-font',
            command: ({ editor, range }: any) => {
                editor.chain().focus().deleteRange(range).insertContent({ type: 'shortText' }).run()
            },
        },
        {
            title: 'خيارات متعددة (Checkbox)',
            icon: 'fa-check-square',
            command: ({ editor, range }: any) => {
                editor.chain().focus().deleteRange(range).insertContent({ type: 'checkbox' }).run()
            },
        },
        {
            title: 'قائمة خيارات (Multiple Choice)',
            icon: 'fa-list-alt',
            command: ({ editor, range }: any) => {
                editor.chain().focus().deleteRange(range).insertContent({ type: 'multipleChoice' }).run()
            },
        },
        {
            title: 'تاريخ',
            icon: 'fa-calendar',
            command: ({ editor, range }: any) => {
                editor.chain().focus().deleteRange(range).insertContent({ type: 'dateField' }).run()
            },
        },
        {
            title: 'مقياس خطي (Linear Scale)',
            icon: 'fa-arrows-alt-h',
            command: ({ editor, range }: any) => {
                editor.chain().focus().deleteRange(range).insertContent({ type: 'linearScale' }).run()
            },
        },
        {
            title: 'رفع ملف',
            icon: 'fa-cloud-upload-alt',
            command: ({ editor, range }: any) => {
                editor.chain().focus().deleteRange(range).insertContent({ type: 'fileUpload' }).run()
            },
        },
    ].filter(item => item.title.toLowerCase().includes(query.toLowerCase()))
}

export const renderItems = () => {
    let component: ReactRenderer | null = null
    let popup: any | null = null

    return {
        onStart: (props: any) => {
            component = new ReactRenderer(CommandList, {
                props,
                editor: props.editor,
            })

            if (!props.clientRect) {
                return
            }

            popup = tippy(document.body, {
                getReferenceClientRect: props.clientRect,
                appendTo: () => document.body,
                content: component.element,
                showOnCreate: true,
                interactive: true,
                trigger: 'manual',
                placement: 'bottom-start',
            })
        },

        onUpdate(props: any) {
            component?.updateProps(props)

            if (!props.clientRect) {
                return
            }

            popup?.setProps({
                getReferenceClientRect: props.clientRect,
            })
        },

        onKeyDown(props: any) {
            if (props.event.key === 'Escape') {
                popup?.hide()
                return true
            }

            return (component?.ref as any)?.onKeyDown(props)
        },

        onExit() {
            popup?.destroy()
            component?.destroy()
        },
    }
}

export default SlashCommand
