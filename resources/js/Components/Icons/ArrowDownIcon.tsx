import React from 'react'

import { cn } from '@/lib/utils'

type Props = {
    className?: string
}

export default function ArrowDownIcon({ className }: Props) {
    return (
        <svg
            className={cn('w-[1rem] h-[1rem]', className)}
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
        >
            <path
                fill="none"
                stroke="rgb(20, 20, 31)"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={48}
                d="M112 184l144 144 144-144"
            />
        </svg>
    )
}
