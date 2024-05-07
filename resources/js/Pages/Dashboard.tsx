import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Head } from '@inertiajs/react'
import { PageProps } from '@/types'
import DeployMessage from '@/Components/project/DeployMessage'
import ProjectList from '@/Components/project/ProjectList'

export default function Dashboard({ auth, projects }: PageProps) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard</h2>}
        >
            <Head title="Dashboard" />

            <div className="space-y-6">
                <ProjectList projects={projects.data} />

                <DeployMessage user={auth.user} />
            </div>
        </AuthenticatedLayout>
    )
}
