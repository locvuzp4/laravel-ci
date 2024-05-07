import { Link, InertiaLinkProps } from '@inertiajs/react'
import { VariantProps, cva } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const navLinksVariants = cva('', {
    variants: {
        active: {
            true: 'border-indigo-400 text-gray-900 focus:border-indigo-700',
            false: 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 focus:text-gray-700 focus:border-gray-300'
        },
        responsive: {
            true: 'w-full flex items-start ps-3 pe-4 py-2 border-l-4 text-base font-medium focus:outline-none transition duration-150 ease-in-out',
            false: 'inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium leading-5 transition duration-150 ease-in-out focus:outline-none'
        }
    },
    defaultVariants: {
        active: false,
        responsive: false
    }
})

export interface NavLinkProps extends InertiaLinkProps, VariantProps<typeof navLinksVariants> {}

export default function NavLink({ active = false, responsive = false, className, children, ...props }: NavLinkProps) {
    return (
        <Link className={cn(navLinksVariants({ active, responsive }), className)} {...props}>
            {children}
        </Link>
    )
}
