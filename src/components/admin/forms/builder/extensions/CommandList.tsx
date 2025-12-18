import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react'

interface CommandListProps {
    items: any[]
    command: any
}

// Ensure proper displayname for forwardRef
const CommandList = forwardRef((props: CommandListProps, ref) => {
    const [selectedIndex, setSelectedIndex] = useState(0)

    const selectItem = (index: number) => {
        const item = props.items[index]
        if (item) {
            props.command(item)
        }
    }

    const upHandler = () => {
        setSelectedIndex((selectedIndex + props.items.length - 1) % props.items.length)
    }

    const downHandler = () => {
        setSelectedIndex((selectedIndex + 1) % props.items.length)
    }

    const enterHandler = () => {
        selectItem(selectedIndex)
    }

    useEffect(() => {
        setSelectedIndex(0)
    }, [props.items])

    useImperativeHandle(ref, () => ({
        onKeyDown: ({ event }: { event: KeyboardEvent }) => {
            if (event.key === 'ArrowUp') {
                upHandler()
                return true
            }
            if (event.key === 'ArrowDown') {
                downHandler()
                return true
            }
            if (event.key === 'Enter') {
                enterHandler()
                return true
            }
            return false
        },
    }))

    return (
        <div className="card shadow-lg border-0 overflow-hidden" style={{ width: '250px', maxHeight: '300px' }}>
            <div className="list-group list-group-flush overflow-auto custom-scrollbar">
                {props.items.length ? (
                    props.items.map((item, index) => (
                        <button
                            key={index}
                            className={`list-group-item list-group-item-action d-flex align-items-center py-2 px-3 border-0 ${index === selectedIndex ? 'active bg-primary text-white' : ''}`}
                            onClick={() => selectItem(index)}
                        >
                            {item.icon && <i className={`fas ${item.icon} me-3 ${index === selectedIndex ? 'text-white' : 'text-primary'}`} style={{ width: '20px' }}></i>}
                            <div className="d-flex flex-column align-items-start">
                                <span className="fw-medium small">{item.title}</span>
                            </div>
                        </button>
                    ))
                ) : (
                    <div className="p-3 text-center text-muted small">لا يوجد نتائج</div>
                )}
            </div>
        </div>
    )
})

CommandList.displayName = 'CommandList'; // Fix for React dev tools

export default CommandList
