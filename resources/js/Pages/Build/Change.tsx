/* eslint-disable @typescript-eslint/no-explicit-any */
import { Head, usePage } from '@inertiajs/react'

import { PageProps } from '@/types'
import { IBuildLogDetail } from '@/types/project'
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import ProjectStatus from '@/Components/Project/ProjectStatus'
import { BlankLink } from '@/Components/Link'
import { EditIcon } from '@/Components/Icons'

function FileChange({ data, link }: { data: string[]; link: string }) {
    return (
        <>
            {data.map((file) => (
                <div key={file} className="flex gap-1 items-center text-lg">
                    <EditIcon className="opacity-80" />
                    <BlankLink href={link}>{file}</BlankLink>
                </div>
            ))}
        </>
    )
}

type Props = {
    build: IBuildLogDetail
}

export default function ProjectChange({ build }: Props) {
    const user = usePage<PageProps>().props.auth.user

    return (
        <AuthenticatedLayout
            user={user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">{build.project.name}</h2>}
        >
            <Head title={build.project.name} />

            <div className="flex justify-between items-start">
                <div className="flex font-[600] text-[1.5rem] gap-[1rem]">
                    <ProjectStatus status={build.status} className="w-[2rem] h-[2rem]" />
                    {`#${build.id} (${build.finished_at})`}
                </div>
            </div>

            <div>
                <p className="text-2xl font-semibold mt-2">Summary</p>

                <div className="ml-8 mt-8">
                    {build.webhook_payload?.commits.map((commit: any, index: any) => (
                        <div key={commit.id} className="flex gap-2">
                            <span>
                                {index + 1}. {commit.message}
                            </span>

                            <div>
                                (<BlankLink href={commit.url}>details</BlankLink>)
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-4 space-y-4">
                    {build.webhook_payload?.commits.map((commit: any) => (
                        <div key={commit.id}>
                            <div className="bg-slate-100 rounded-lg p-4">
                                <div className="space-x-2">
                                    <span>Commit</span>
                                    <BlankLink href={commit.url}>{commit.tree_id}</BlankLink>
                                    <span>by</span>
                                    <BlankLink href={`https://github.com/${commit.committer.name}`}>
                                        {commit.committer.username}
                                    </BlankLink>
                                </div>

                                <div className="mt-1">{commit.message}</div>
                            </div>

                            <div className="mt-2 space-y-1.5">
                                <FileChange link={commit.url} data={commit.added} />
                                <FileChange link={commit.url} data={commit.modified} />
                                <FileChange link={commit.url} data={commit.removed} />
                            </div>
                        </div>
                    ))}
                </div>

                {!build.webhook_payload && <p className="text-xl font-semibold opacity-60">No change</p>}
            </div>
        </AuthenticatedLayout>
    )
}
