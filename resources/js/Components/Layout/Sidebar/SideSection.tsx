import { cn } from '@/lib/utils'
import React from 'react'

export function SideSection({ children, className }: { children: React.ReactNode; className?: string }) {
    return <div className={cn('mt-8 w-[21.25rem] mx-[.75rem]', className)}>{children}</div>
}

export function SideMenu({ children, className }: { children: React.ReactNode; className?: string }) {
    return <div className={cn('text-[.9rem] flex flex-col gap-[5px] mb-[1.75rem]', className)}>{children}</div>
}
