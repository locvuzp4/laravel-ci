/* eslint-disable @typescript-eslint/no-explicit-any */
import { Head, Link, usePage } from '@inertiajs/react'

import { PageProps } from '@/types'
import { IProjectChangePageProps } from '@/types/project'
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Fragment } from 'react/jsx-runtime'
import { BlankLink } from '@/Components/Link'

export default function ProjectChange({ builds, project }: IProjectChangePageProps) {
    const user = usePage<PageProps>().props.auth.user

    return (
        <AuthenticatedLayout
            user={user}
            builds={builds.data}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">{project.name}</h2>}
        >
            <Head title={project.name} />

            <div>
                <h2 className="text-3xl font-bold mb-4">Change</h2>

                <ul className="flex flex-col gap-4">
                    {builds.data.map((build) => (
                        <Fragment key={build.id}>
                            <Link
                                href={`/build/${project.id}/${build.id}/change`}
                                className="font-semibold text-2xl text-[rgb(0,111,230)] hover:underline transition-all duration-200"
                            >
                                #{build.id} ({build.finished_at})
                            </Link>

                            <div className="ml-12">
                                {build.webhook_payload.commits.map((commit: any, index: any) => (
                                    <div key={commit.id} className="space-x-2">
                                        <span>
                                            {index + 1}. {commit.message}
                                        </span>
                                        <span>ー</span>
                                        <BlankLink href={`https://github.com/${commit.committer.name}`}>
                                            {commit.author.name}
                                        </BlankLink>
                                    </div>
                                ))}
                            </div>
                        </Fragment>
                    ))}
                </ul>
            </div>
        </AuthenticatedLayout>
    )
}
