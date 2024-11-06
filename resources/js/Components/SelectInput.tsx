import { forwardRef, useEffect, useImperativeHandle, useRef, SelectHTMLAttributes } from 'react'

interface Option {
    id: number
    email: string
}

interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
    isFocused?: boolean
    options: Option[]
}

export default forwardRef(function SelectInput(
    { className = '', isFocused = false, options, ...props }: SelectInputProps,
    ref
) {
    const localRef = useRef<HTMLSelectElement>(null)

    useImperativeHandle(ref, () => ({
        focus: () => localRef.current?.focus()
    }))

    useEffect(() => {
        if (isFocused) {
            localRef.current?.focus()
        }
    }, [isFocused])

    return (
        <select
            {...props}
            className={
                'border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm ' + className
            }
            ref={localRef}
        >
            {options.map((option) => (
                <option key={option.id} value={option.id}>
                    {option.email}
                </option>
            ))}
        </select>
    )
})
