import React from 'react'

import { cn } from '@/lib/utils'

type Props = {
    className?: string
}

export default function PlusIcon({ className }: Props) {
    return (
        <svg
            className={cn('w-[1.2rem] h-[1.2rem]', className)}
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
                d="M256 112v288M400 256H112"
            ></path>
        </svg>
    )
}
