import { forwardRef, useEffect, useRef, TextareaHTMLAttributes } from 'react'

export default forwardRef(function TextareaInput({
    className = '',
    isFocused = false,
    ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { isFocused?: boolean }) {
    const localRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        if (isFocused) {
            localRef.current?.focus()
        }
    }, [])

    return (
        <textarea
            {...props}
            className={
                'border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm ' + className
            }
        />
    )
})
