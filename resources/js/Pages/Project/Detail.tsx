import React from 'react'
import { Head, usePage } from '@inertiajs/react'

import { PageProps } from '@/types'
import { ProjectDetailPageProps } from '@/types/project'
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { PenIcon } from '@/Components/Icons'
import BuildLogItem from '@/Components/Project/BuildLogItem'
import ProjectStatus from '@/Components/Project/ProjectStatus'

export default function ProductDetail({
    project,
    builds,
    last_build,
    last_failed_build,
    last_success_build
}: ProjectDetailPageProps) {
    const user = usePage<PageProps>().props.auth.user

    return (
        <AuthenticatedLayout
            user={user}
            builds={builds.data}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">{project.name}</h2>}
        >
            <Head title={project.name} />

            <div className="flex font-[600] text-[1.5rem] gap-[1rem]">
                <ProjectStatus status={project.current_status} className="w-[2rem] h-[2rem]" />
                {project.name}
            </div>

            <div className="flex justify-end text-[0.813rem] font-[500]">
                <a
                    href=""
                    className="flex gap-[1ch] items-center hover:bg-[#f1f1f7] py-[.5rem] px-[.85rem] rounded-[.66rem]"
                >
                    <PenIcon className="w-[1rem]" />
                    Add description
                </a>
            </div>

            <div className="flex justify-end text-[0.813rem] font-[500]">
                <a
                    href=""
                    className="flex gap-[1ch] items-center bg-[#f7f7fa] hover:bg-[#f1f1f7] py-[.5rem] px-[.85rem] rounded-[.66rem]"
                >
                    Disable Project
                </a>
            </div>

            <h2 className="text-[1.35rem] font-[650] mb-[1.75rem]">Permalinks</h2>

            <ul className="my-[0.25rem] pl-[2.5rem] list-disc text-[0.875rem] font-[500]">
                {last_build && <BuildLogItem projectId={project.id} build={last_build} />}
                {last_success_build && (
                    <BuildLogItem status="successful" projectId={project.id} build={last_success_build} />
                )}
                {last_failed_build && <BuildLogItem status="failed" projectId={project.id} build={last_failed_build} />}
            </ul>
        </AuthenticatedLayout>
    )
}
