import React from 'react'

import { cn } from '@/lib/utils'

type Props = {
    className?: string
}

export default function PlayIcon({ className }: Props) {
    return (
        <svg
            className={cn('w-[1.375rem] h-[1.375rem]', className)}
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
        >
            <path
                d="M112,111V401c0,17.44,17,28.52,31,20.16l247.9-148.37c12.12-7.25,12.12-26.33,0-33.58L143,90.84C129,82.48,112,93.56,112,111Z"
                style={{
                    fill: 'none',
                    stroke: 'currentColor',
                    strokeMiterlimit: 10,
                    strokeWidth: '32px'
                }}
            />
        </svg>
    )
}
