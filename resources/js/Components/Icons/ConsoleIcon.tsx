import React from 'react'

import { cn } from '@/lib/utils'

type Props = {
    className?: string
}

export default function ConsoleIcon({ className }: Props) {
    return (
        <svg
            className={cn('w-[1.5rem] h-[1.3rem]', className)}
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
        >
            <rect
                x="32"
                y="48"
                width="448"
                height="416"
                rx="48"
                ry="48"
                fill="none"
                stroke="currentColor"
                strokeLinejoin="round"
                strokeWidth="32"
            ></rect>
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="32"
                d="M96 112l80 64-80 64M192 240h64"
            ></path>
        </svg>
    )
}
