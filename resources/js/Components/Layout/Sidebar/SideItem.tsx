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
    routeName: string
    clickAction?: () => void
}

export default function SideItem({ icon, title, className, routeName, clickAction, ...props }: Props) {
    const active = route().current() === routeName

    const handleOnClick = () => {
        if (typeof clickAction === 'function') clickAction()
    }

    if (clickAction) {
        return (
            <button className={cn(sideItemVariants({ active }), className)} onClick={handleOnClick}>
                {icon}
                {title}
            </button>
        )
    }

    return (
        <Link className={cn(sideItemVariants({ active }), className)} {...props}>
            {icon}
            {title}
        </Link>
    )
}
