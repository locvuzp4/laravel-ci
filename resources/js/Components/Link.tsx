import { cn } from '@/lib/utils'

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {}

export function BlankLink({ className, children, ...props }: LinkProps) {
    return (
        <a
            rel="noreferrer"
            target="_blank"
            className={cn(className, 'font-medium text-[rgb(0,111,230)] hover:underline transition-all duration-200')}
            {...props}
        >
            {children}
        </a>
    )
}
