import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Head } from '@inertiajs/react'
import { PageProps } from '@/types'
import DeployMessage from '@/Components/project/DeployMessage'
import { Button } from '@/Components/Button'
import ProjectList from '@/Components/project/ProjectList'

export default function Dashboard({ auth, projects }: PageProps) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard</h2>}
        >
            <Head title="Dashboard" />

            <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                <div className="bg-white overflow-hidden shadow sm:rounded-lg">
                    <div className="p-6 text-gray-900">
                        <Button>Start build</Button>
                    </div>
                </div>

                <ProjectList projects={projects.data} />

                <DeployMessage user={auth.user} />
            </div>
        </AuthenticatedLayout>
    )
}
