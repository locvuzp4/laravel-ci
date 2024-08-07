/* eslint-disable @typescript-eslint/no-explicit-any */
import { Head, useForm, usePage } from '@inertiajs/react'
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd'
import { PageProps } from '@/types'
import { IProjectEditPageProps } from '@/types/project'
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Transition } from '@headlessui/react'
import InputError from '@/Components/InputError'
import InputLabel from '@/Components/InputLabel'
import TextInput from '@/Components/TextInput'
import { Button } from '@/Components/Button'
import { FormEventHandler, useState } from 'react'
import { DragDropIcon, PlusIcon, TrashIcon } from '@/Components/Icons'

export default function ProjectEdit({ builds, project }: IProjectEditPageProps) {
    const user = usePage<PageProps>().props.auth.user
    const { data, setData, put, errors, processing, recentlySuccessful } = useForm({
        id: project.id,
        name: project.name,
        repository: project.repository,
        branch: project.branch,
        hostname: project.hostname ?? '',
        directory: project.directory,
        command: project.command,
        path: project.path ?? ''
    })
    const [commandInputs, setCommandInputs] = useState<string[]>(data.command)

    const updateCommandInputs = (newCommands: string[]) => {
        setCommandInputs(newCommands)
        setData('command', newCommands)
    }

    const addCommandInput = () => {
        const newCommands = [...commandInputs, '']
        updateCommandInputs(newCommands)
    }

    const removeCommandInput = (index: number) => {
        const newCommands = [...commandInputs]
        newCommands.splice(index, 1)
        updateCommandInputs(newCommands)
    }
    const onDragEnd = (result: DropResult) => {
        if (!result.destination) {
            return
        }
        const newCommands = Array.from(commandInputs)
        const [movedCommand] = newCommands.splice(result.source.index, 1)
        newCommands.splice(result.destination.index, 0, movedCommand)
        updateCommandInputs(newCommands)
    }
    const submit: FormEventHandler = (e) => {
        e.preventDefault()
        put(route('project.update', project.id))
    }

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
                        <InputLabel htmlFor="hostname" value="Hostname" />

                        <TextInput
                            id="hostName"
                            className="mt-1 block w-full"
                            value={data.hostname}
                            onChange={(e) => setData('hostname', e.target.value)}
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
                        <DragDropContext onDragEnd={onDragEnd}>
                            <Droppable droppableId="commands">
                                {(providedDroppable) => (
                                    <div {...providedDroppable.droppableProps} ref={providedDroppable.innerRef}>
                                        {commandInputs.map((cmd, index) => (
                                            <Draggable key={index} draggableId={`command-${index}`} index={index}>
                                                {(providedDraggable) => (
                                                    <div
                                                        ref={providedDraggable.innerRef}
                                                        {...providedDraggable.draggableProps}
                                                        {...providedDraggable.dragHandleProps}
                                                        className="flex flex-row items-center mt-2"
                                                    >
                                                        <TextInput
                                                            id={`command_${index}`}
                                                            className="block w-full"
                                                            value={cmd}
                                                            onChange={(e) => {
                                                                const newCommands = [...commandInputs]
                                                                newCommands[index] = e.target.value
                                                                updateCommandInputs(newCommands)
                                                            }}
                                                            required
                                                        />
                                                        <Button type="button" onClick={() => removeCommandInput(index)}>
                                                            <TrashIcon />
                                                        </Button>
                                                        <div className="ml-2">
                                                            <DragDropIcon />
                                                        </div>
                                                    </div>
                                                )}
                                            </Draggable>
                                        ))}
                                        {providedDroppable.placeholder}
                                    </div>
                                )}
                            </Droppable>
                        </DragDropContext>
                        <InputError className="mt-2" message={errors.command} />
                        <Button className="mt-2" type="button" onClick={addCommandInput}>
                            <PlusIcon />
                        </Button>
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
