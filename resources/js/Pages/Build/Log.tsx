import { Head, usePage } from '@inertiajs/react'

import { PageProps } from '@/types'
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { IBuildLogDetail } from '@/types/project'
import DeployMessage, { DeployMessageWrapper } from '@/Components/Project/DeployMessage'
import ProjectStatus from '@/Components/Project/ProjectStatus'

type Props = {
    build: IBuildLogDetail
}

function LogContent({ build }: Props) {
    if (build.status === 'pending') return <DeployMessage buildId={build.id} />

    return (
        <DeployMessageWrapper>
            {build.output.split('\n').map((line, index) => (
                <span key={index}>
                    {line}
                    <br />
                </span>
            ))}
        </DeployMessageWrapper>
    )
}

export default function Log({ build }: Props) {
    const user = usePage<PageProps>().props.auth.user

    return (
        <AuthenticatedLayout
            user={user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">{build.project.name}</h2>}
        >
            <Head title={build.project.name} />

            <div className="flex font-[600] text-[1.5rem] gap-[1rem] mb-4">
                <ProjectStatus status={build.status} className="w-[2rem] h-[2rem]" />
                Console output
            </div>

            <LogContent build={build} />
        </AuthenticatedLayout>
    )
}
