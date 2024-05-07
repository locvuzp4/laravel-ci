import React from 'react'
import { Head, usePage } from '@inertiajs/react'

import { PageProps, ProjectDetailPageProps } from '@/types'
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import DeployMessage from '@/Components/project/DeployMessage'
import { Button } from '@/Components/Button'
import { PlayIcon } from '@/Components/Icons'
import { startBuild } from '@/Actions/project'

export default function ProjectBuild({ project }: ProjectDetailPageProps) {
    const user = usePage<PageProps>().props.auth.user

    const onStartBuild = async () => {
        if (!project) return

        await startBuild(project.id)
    }

    return (
        <AuthenticatedLayout
            user={user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">ProductDetail</h2>}
        >
            <Head title={project.name} />

            <Button className="my-4 bg-[#f7f7fa]" variant="link" onClick={onStartBuild}>
                <PlayIcon /> Start build
            </Button>

            <DeployMessage user={user} projectId={project.id} />
        </AuthenticatedLayout>
    )
}
