import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Head, useForm, usePage } from '@inertiajs/react'
import { PageProps } from '@/types'
import { FormEventHandler } from 'react'
import InputLabel from '@/Components/InputLabel'
import TextInput from '@/Components/TextInput'
import InputError from '@/Components/InputError'
import TextareaInput from '@/Components/TextareaInput'
import { Button } from '@/Components/Button'

export default function Dashboard() {
    const user = usePage<PageProps>().props.auth.user
    const submit: FormEventHandler = (e) => {
        e.preventDefault()
        post(route('project.store'))
    }

    const { data, setData, post, errors, processing } = useForm({
        name: '',
        repository: '',
        branch: '',
        directory: '',
        command: '',
        path: ''
    })

    return (
        <AuthenticatedLayout
            user={user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Create Project</h2>}
        >
            <Head title="Create Project" />

            <div>
                <h2 className="text-3xl font-bold mb-4">Create Project</h2>
                <form onSubmit={submit} className="mt-6 space-y-6">
                    <div>
                        <InputLabel htmlFor="name" value="Name" />

                        <TextInput
                            id="name"
                            className="mt-1 block w-full"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            required
                            isFocused
                            autoComplete="name"
                        />

                        <InputError className="mt-2" message={errors.name} />
                    </div>

                    <div>
                        <InputLabel htmlFor="repository" value="Repository" />

                        <TextInput
                            id="repository"
                            className="mt-1 block w-full"
                            value={data.repository}
                            onChange={(e) => setData('repository', e.target.value)}
                            required
                        />

                        <InputError className="mt-2" message={errors.repository} />
                    </div>

                    <div>
                        <InputLabel htmlFor="branch" value="Branch" />

                        <TextInput
                            id="branch"
                            className="mt-1 block w-full"
                            value={data.branch}
                            onChange={(e) => setData('branch', e.target.value)}
                            required
                        />

                        <InputError className="mt-2" message={errors.branch} />
                    </div>

                    <div>
                        <InputLabel htmlFor="directory" value="Directory" />

                        <TextInput
                            id="directory"
                            className="mt-1 block w-full"
                            value={data.directory}
                            onChange={(e) => setData('directory', e.target.value)}
                            required
                        />

                        <InputError className="mt-2" message={errors.directory} />
                    </div>

                    <div>
                        <InputLabel htmlFor="command" value="Command" />

                        <TextareaInput
                            id="command"
                            className="mt-1 block w-full"
                            value={data.command}
                            onChange={(e) => setData('command', e.target.value)}
                            required
                        />

                        <InputError className="mt-2" message={errors.command} />
                    </div>

                    <div>
                        <InputLabel htmlFor="path" value="Path" />

                        <TextInput
                            id="path"
                            className="mt-1 block w-full"
                            value={data.path}
                            onChange={(e) => setData('path', e.target.value)}
                        />

                        <InputError className="mt-2" message={errors.path} />
                    </div>

                    <div className="flex items-center gap-4">
                        <Button disabled={processing}>Save</Button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    )
}
