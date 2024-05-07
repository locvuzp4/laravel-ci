import React from 'react'
import { VariantProps, cva } from 'class-variance-authority'

import { cn } from '@/lib/utils'
import { Link } from '@inertiajs/react'

const buttonVariants = cva(
    'inline-flex items-center px-4 py-2 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition ease-in-out duration-150 disabled:opacity-25',
    {
        variants: {
            variant: {
                primary:
                    'bg-gray-800 text-white hover:bg-gray-700 focus:bg-gray-700 active:bg-gray-900 focus:ring-indigo-500 tracking-widest uppercase font-semibold',
                danger: 'bg-red-600 text-white hover:bg-red-500 active:bg-red-700 focus:ring-red-500 tracking-widest uppercase font-semibold',
                secondary:
                    'bg-white border-gray-300 text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-indigo-500 tracking-widest uppercase font-semibold',
                outline: 'text-blue-600 hover:underline border-0',
                link: 'text-[#006fe6] hover:bg-[#eeeef4] transition-colors duration-200'
            }
        },
        defaultVariants: {
            variant: 'primary'
        }
    }
)

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
        VariantProps<typeof buttonVariants> {
    link?: string
}

const Button = ({ className, variant, children, link, ...props }: ButtonProps) => {
    return (
        <button className={cn('relative', buttonVariants({ variant }), className)} {...props}>
            {children}
            {link && <Link href={link} className="absolute w-full h-full top-0 left-0" />}
        </button>
    )
}
Button.displayName = 'Button'

export { Button, buttonVariants }
