import { IProject } from '@/types/project'
import { DefaultTable } from '@/Components/Table'
import { Button } from '@/Components/Button'
import { PlayIcon } from '@/Components/Icons'
import ProjectStatus from './ProjectStatus'
import { startBuild } from '@/Actions/project'
import { router } from '@inertiajs/react'

type Props = {
    projects: IProject[]
}

export default function ProjectList({ projects }: Props) {
    const onStartBuild = async (projectId: string) => {
        const response = await startBuild(parseInt(projectId))

        if (response) {
            router.replace(`/build/${projectId}/${response.build_id}/log`)
        }
    }

    return (
        <div className="w-full">
            <>{console.log('==> something new', projects)}</>
            <DefaultTable
                columns={[
                    {
                        title: 'S',
                        dataIndex: 'status',
                        render: (value) => <ProjectStatus status={value} />
                    },
                    {
                        title: 'Project Name',
                        dataIndex: 'name',
                        render: (value, project) => (
                            <Button link={`/project/${project.id}`} variant="link" className="py-0.5 px-1">
                                {value}
                            </Button>
                        )
                    },
                    {
                        title: 'Last Success',
                        dataIndex: 'last_success_at',
                        render: (value) => <p>{value ?? 'N/A'}</p>
                    },
                    {
                        title: 'Last failed',
                        dataIndex: 'last_failed_at',
                        render: (value) => <p>{value ?? 'N/A'}</p>
                    },
                    {
                        title: 'Action',
                        dataIndex: 'id',
                        render: (value, project) => (
                            <Button variant="outline" onClick={() => onStartBuild(project.id)}>
                                <PlayIcon />
                            </Button>
                        )
                    }
                ]}
                dataSources={projects.map((project) => ({
                    id: project.id,
                    name: project.name,
                    last_success_at: project.last_success_at,
                    last_failed_at: project.last_failed_at,
                    status: project.current_status
                }))}
            />
        </div>
    )
}
