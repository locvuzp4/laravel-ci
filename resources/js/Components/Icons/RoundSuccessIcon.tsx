import React from 'react'

import { cn } from '@/lib/utils'

type Props = {
    className?: string
}

export default function RoundSuccessIcon({ className }: Props) {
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
                stroke="rgb(30, 166, 75)"
                strokeLinecap="round"
                strokeMiterlimit="10"
                strokeWidth="36"
            ></ellipse>
            <path
                d="M336 189L224 323L176 269.4"
                fill="transparent"
                stroke="rgb(30, 166, 75)"
                strokeWidth="36"
                strokeLinecap="round"
                strokeLinejoin="round"
            ></path>
        </svg>
    )
}
