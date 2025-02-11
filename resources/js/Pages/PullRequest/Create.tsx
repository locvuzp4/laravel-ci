import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Head, useForm } from '@inertiajs/react'
import { PageProps } from '@/types'
import { FormEventHandler, useState } from 'react'
import InputLabel from '@/Components/InputLabel'
import TextInput from '@/Components/TextInput'
import InputError from '@/Components/InputError'
import { Button } from '@/Components/Button'
import SelectInput from '@/Components/SelectInput'
import { BlankLink } from '@/Components/Link'
import axios from 'axios'

export default function CreatePullRequest({ auth: { user }, managers, noManagers }: PageProps) {
    const { data, setData, errors, processing } = useForm({
        url: '',
        base: 'main',
        head: '',
        title: '',
        user_id: managers.length > 0 ? managers[0].id : ''
    })
    const [message, setMessage] = useState<string>('')
    const [messageErrors, setMessageErrors] = useState<string>('')
    const submit: FormEventHandler = (e) => {
        e.preventDefault()
        axios
            .post(route('pull-request.store'), data)
            .then((response) => {
                setMessage(response.data.message)
                setMessageErrors('')
                setData({
                    url: '',
                    base: 'main',
                    head: '',
                    title: '',
                    user_id: managers.length > 0 ? managers[0].id : ''
                })
            })
            .catch((error) => {
                setMessageErrors(error.response.data.messageErrors)
                setMessage('')
            })
    }

    if (noManagers) {
        return (
            <AuthenticatedLayout
                user={user}
                header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Create Pull Request</h2>}
            >
                <Head title="Create Pull Request" />
                <div>
                    <h2 className="text-3xl font-bold mb-4">Create Pull Request</h2>
                    <p className="text-red-600">No managers available with GitHub access tokens.</p>
                </div>
            </AuthenticatedLayout>
        )
    }

    return (
        <AuthenticatedLayout
            user={user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Create Pull Request</h2>}
        >
            <Head title="Create Project" />

            <div>
                <h2 className="text-3xl font-bold mb-4">Create Pull Request</h2>
                {messageErrors && <p className="text-red-600">{messageErrors}</p>}
                {message && (
                    <>
                        <p className="inline-block">Lastest Pull Request: </p>
                        <BlankLink href={message} className="ml-1 text-sky-700 font-black">
                            {message}
                        </BlankLink>
                    </>
                )}
                <form onSubmit={submit} className="mt-6 space-y-6">
                    <div>
                        <InputLabel htmlFor="url" value="Link" />

                        <TextInput
                            id="url"
                            className="mt-1 block w-full"
                            value={data.url}
                            onChange={(e) => setData('url', e.target.value)}
                            placeholder="URL"
                            required
                            isFocused
                            autoComplete="url"
                        />
                        <InputError className="mt-2" message={errors.url} />
                    </div>

                    <div>
                        <InputLabel htmlFor="base" value="Base" />

                        <TextInput
                            id="base"
                            className="mt-1 block w-full"
                            value={data.base}
                            onChange={(e) => setData('base', e.target.value)}
                            placeholder="Base"
                            required
                        />

                        <InputError className="mt-2" message={errors.base} />
                    </div>

                    <div>
                        <InputLabel htmlFor="head" value="Head" />

                        <TextInput
                            id="head"
                            className="mt-1 block w-full"
                            value={data.head}
                            onChange={(e) => setData('head', e.target.value)}
                            placeholder="Head"
                            required
                        />

                        <InputError className="mt-2" message={errors.head} />
                    </div>

                    <div>
                        <InputLabel htmlFor="title" value="Title" />

                        <TextInput
                            id="title"
                            className="mt-1 block w-full"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            placeholder="Title"
                            required
                        />

                        <InputError className="mt-2" message={errors.title} />
                    </div>

                    <div>
                        <InputLabel htmlFor="user" value="User" />
                        <SelectInput
                            id="user"
                            className="mt-1 block w-full"
                            value={data.user_id}
                            onChange={(e) => setData('user_id', Number(e.target.value))}
                            options={managers.map((manager) => ({
                                id: manager.id,
                                email: manager.email
                            }))}
                        />
                        <InputError className="mt-2" message={errors.user_id} />
                    </div>

                    <div className="flex items-center gap-4">
                        <Button disabled={processing}>Create</Button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    )
}
