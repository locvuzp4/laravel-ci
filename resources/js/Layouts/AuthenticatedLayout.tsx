import { PropsWithChildren, ReactNode } from 'react'

import { User } from '@/types'
import { IBuildLog } from '@/types/project'
import Navbar from '@/Components/Layout/Navbar'
import Sidebar from '@/Components/Layout/Sidebar'

export default function Authenticated({
    user,
    builds,
    header,
    children
}: PropsWithChildren<{ user: User; builds?: IBuildLog[]; header?: ReactNode }>) {
    return (
        <div className="min-h-screen">
            <Navbar user={user} />

            {header && (
                <header className="bg-white shadow">
                    <div className="mx-auto py-6 px-4 sm:px-6 lg:px-8">{header}</div>
                </header>
            )}

            <main className="flex py-6 max-w-[1600px] mx-auto">
                <Sidebar builds={builds} />

                <div className="grow shrink w-0 p-[1.75rem]">{children}</div>
            </main>
        </div>
    )
}
