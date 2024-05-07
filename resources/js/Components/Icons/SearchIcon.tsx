import React from 'react'

import { cn } from '@/lib/utils'

type Props = {
    className?: string
}

export default function SearchIcon({ className }: Props) {
    return (
        <svg
            className={cn('h-[1.1rem] w-[1.1rem] absolute top-[.55rem] left-[.55rem]', className)}
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
        >
            <path
                d="M221.09 64a157.09 157.09 0 10157.09 157.09A157.1 157.1 0 00221.09 64z"
                fill="none"
                stroke="currentColor"
                strokeMiterlimit="10"
                strokeWidth="32"
            ></path>
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeMiterlimit="10"
                strokeWidth="32"
                d="M338.29 338.29L448 448"
            ></path>
        </svg>
    )
}
