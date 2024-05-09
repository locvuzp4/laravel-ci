import React from 'react'

import { cn } from '@/lib/utils'

type Props = {
    className?: string
}

export default function RoundDisableIcon({ className }: Props) {
    return (
        <svg
            className={cn('h-[1rem] w-[1rem]', className)}
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
        >
            <ellipse
                cx="256"
                cy="256"
                rx="210"
                ry="210"
                fill="none"
                stroke="var(--text-color-secondary)"
                strokeLinecap="round"
                strokeMiterlimit="10"
                strokeWidth="36"
            ></ellipse>
            <ellipse
                cx="256"
                cy="256"
                rx="100"
                ry="100"
                fill="none"
                stroke="var(--text-color-secondary)"
                strokeLinecap="round"
                strokeMiterlimit="10"
                strokeWidth="36"
            ></ellipse>
            <path
                fill="none"
                stroke="var(--text-color-secondary)"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="36"
                d="M192 320l128-128"
            ></path>
        </svg>
    )
}
