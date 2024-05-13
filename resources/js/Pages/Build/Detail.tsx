import { Head, Link, usePage } from '@inertiajs/react'

import { PageProps } from '@/types'
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { IBuildLogDetail } from '@/types/project'
import ProjectStatus from '@/Components/Project/ProjectStatus'
import { HtmlIcon } from '@/Components/Icons'
import GitLog from '@/Components/Project/GitLog'

type Props = {
    build: IBuildLogDetail
}

function LogLink({ title, href }: { title: string; href: string }) {
    return (
        <Link href={href} className="hover:underline text-[rgb(0,111,230)] transition-all">
            {title}
        </Link>
    )
}

export default function Detail({ build }: Props) {
    const user = usePage<PageProps>().props.auth.user

    return (
        <AuthenticatedLayout
            user={user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">{build.project.name}</h2>}
        >
            <Head title={build.project.name} />
            <>{console.log('==> build detail', build)}</>
            <div className="flex justify-between items-start">
                <div className="flex font-[600] text-[1.5rem] gap-[1rem]">
                    <ProjectStatus status={build.status} className="w-[2rem] h-[2rem]" />
                    {`#${build.id} (${build.finished_at})`}
                </div>

                <p className="font-medium text-sm">
                    Started {build.display_finished_at}
                    <br />
                    Took <LogLink title={build.duration} href={`/build/${build.project.id}/${build.id}/log`} /> on
                    built-in
                </p>
            </div>

            <div className="flex items-center gap-4 mt-12">
                <HtmlIcon className="w-[3rem] h-[3rem]" />
                <div>
                    <span className="uppercase">{build.status}</span> build (
                    <LogLink title="log" href={`/build/${build.project.id}/${build.id}/log`} />)
                </div>
            </div>

            {build.webhook_payload && <GitLog webhook_payload={build.webhook_payload} />}
        </AuthenticatedLayout>
    )
}
