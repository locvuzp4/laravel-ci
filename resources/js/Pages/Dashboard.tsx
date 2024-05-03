import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Head } from '@inertiajs/react'
import { PageProps } from '@/types'
import PrimaryButton from '@/Components/PrimaryButton'
import axios from 'axios'
import DeployMessage from '@/Components/project/DeployMessage'

export default function Dashboard({ auth, projects }: PageProps) {
    const onSubmit = async () => {
        try {
            await axios.post('/api/build')
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard</h2>}
        >
            <Head title="Dashboard" />
            <>{console.log('==> all project', projects)}</>

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <PrimaryButton onClick={onSubmit}>Start build</PrimaryButton>
                        </div>
                    </div>

                    <DeployMessage user={auth.user} />
                </div>
            </div>
        </AuthenticatedLayout>
    )
}
