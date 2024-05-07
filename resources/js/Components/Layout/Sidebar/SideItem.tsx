import { VariantProps, cva } from 'class-variance-authority'

import { InertiaLinkProps, Link } from '@inertiajs/react'
import { cn } from '@/lib/utils'

const sideItemVariants = cva(
    'py-[.55rem] px-[.7rem] flex gap-[.75rem] rounded-[.66rem] hover:bg-[#eeeef4] transition-colors duration-200',
    {
        variants: {
            active: {
                true: 'bg-[#eeeef4] font-[600]',
                false: ''
            }
        },
        defaultVariants: {
            active: false
        }
    }
)

interface Props extends InertiaLinkProps, VariantProps<typeof sideItemVariants> {
    icon: React.ReactNode
    title: string
    href: string
    routeName: string
}

export default function SideItem({ icon, title, href, className, routeName, ...props }: Props) {
    const active = route().current() === routeName

    return (
        <Link href={href} className={cn(sideItemVariants({ active }), className)} {...props}>
            {icon}
            <>{console.log('==> router', route().current())}</>
            {title}
        </Link>
    )
}
