/* eslint-disable @typescript-eslint/no-explicit-any */
import { Head, useForm, usePage } from '@inertiajs/react'

import { PageProps } from '@/types'
import { IProjectEditPageProps } from '@/types/project'
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Transition } from '@headlessui/react'
import InputError from '@/Components/InputError'
import InputLabel from '@/Components/InputLabel'
import TextInput from '@/Components/TextInput'
import { Button } from '@/Components/Button'
import { FormEventHandler } from 'react'
import TextareaInput from '@/Components/TextareaInput'

export default function ProjectEdit({ builds, project }: IProjectEditPageProps) {
    const user = usePage<PageProps>().props.auth.user
    const submit: FormEventHandler = (e) => {
        e.preventDefault()
        put(route('project.update', project.id))
    }

    const { data, setData, put, errors, processing, recentlySuccessful } = useForm({
        id: project.id,
        name: project.name,
        repository: project.repository,
        branch: project.branch,
        directory: project.directory,
        command: project.command,
        path: project.path ?? ''
    })

    return (
        <AuthenticatedLayout
            user={user}
            builds={builds.data}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">{project.name}</h2>}
        >
            <Head title={project.name} />

            <div>
                <h2 className="text-3xl font-bold mb-4">Edit</h2>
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
                            className="mt-1 block w-full opacity-50"
                            value={data.repository}
                            required
                            disabled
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
                        <Button disabled={processing}>Update</Button>

                        <Transition
                            show={recentlySuccessful}
                            enter="transition ease-in-out"
                            enterFrom="opacity-0"
                            leave="transition ease-in-out"
                            leaveTo="opacity-0"
                        >
                            <p className="text-sm text-gray-600">Updated.</p>
                        </Transition>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    )
}
