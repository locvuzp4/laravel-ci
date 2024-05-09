import React from 'react'

import { cn } from '@/lib/utils'

type Props = {
    className?: string
}

export default function ArrowRightIcon({ className }: Props) {
    return (
        <svg
            className={cn('w-[1.3rem] h-[1.3rem]', className)}
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="32"
                d="M244 400L100 256l144-144M120 256h292"
            ></path>
        </svg>
    )
}
