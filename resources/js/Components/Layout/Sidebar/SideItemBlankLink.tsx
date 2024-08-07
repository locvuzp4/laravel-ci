import { VariantProps, cva } from 'class-variance-authority'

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

interface Props extends VariantProps<typeof sideItemVariants> {
    icon: React.ReactNode
    title: string
    routeName: string
    href: string
    clickAction?: () => void
}

export default function SideItemBlankLink({ icon, title, routeName, href, clickAction, ...props }: Props) {
    const active = route().current() === routeName

    const handleOnClick = () => {
        if (typeof clickAction === 'function') clickAction()
    }

    if (clickAction) {
        return (
            <button className={cn(sideItemVariants({ active }))} onClick={handleOnClick}>
                {icon}
                {title}
            </button>
        )
    }

    return (
        <a className={cn(sideItemVariants({ active }))} href={href} {...props} rel="noreferrer" target="_blank">
            {icon}
            {title}
        </a>
    )
}
