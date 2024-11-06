import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Head } from '@inertiajs/react'
import { PageProps } from '@/types'
import ProjectList from '@/Components/Project/ProjectList'

export default function Dashboard({ auth, projects }: PageProps) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">CI/CD</h2>}
        >
            <Head title="CI/CD" />

            <ProjectList projects={projects.data} />
        </AuthenticatedLayout>
    )
}
