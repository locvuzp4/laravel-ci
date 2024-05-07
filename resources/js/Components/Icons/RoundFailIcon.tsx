import React from 'react'

import { cn } from '@/lib/utils'

type Props = {
    className?: string
}

export default function RoundFailIcon({ className }: Props) {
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
                stroke="rgb(230, 0, 31)"
                strokeLinecap="round"
                strokeMiterlimit="10"
                strokeWidth="36"
            ></ellipse>
            <path
                fill="none"
                stroke="rgb(230, 0, 31)"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="36"
                d="M320 320L192 192M192 320l128-128"
            ></path>
        </svg>
    )
}
