import React from 'react'

import { cn } from '@/lib/utils'

type Props = {
    className?: string
}

export default function HtmlIcon({ className }: Props) {
    return (
        <svg
            className={cn('w-[1.375rem] h-[1.375rem]', className)}
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={32}
                d="M160 368L32 256l128-112M352 368l128-112-128-112M304 96l-96 320"
            />
        </svg>
    )
}
