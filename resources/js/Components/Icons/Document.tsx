import React from 'react'

import { cn } from '@/lib/utils'

type Props = {
    className?: string
}

export default function Document({ className }: Props) {
    return (
        <svg
            className={cn('w-[1.375rem] h-[1.375rem]', className)}
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
        >
            <rect
                x={96}
                y={48}
                width={320}
                height={416}
                rx={48}
                ry={48}
                fill="none"
                stroke="currentColor"
                strokeLinejoin="round"
                strokeWidth={32}
            />
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={32}
                d="M176 128h160M176 208h160M176 288h80"
            />
        </svg>
    )
}
