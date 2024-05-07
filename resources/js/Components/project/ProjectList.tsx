import { IProject } from '@/types/project'
import { DefaultTable } from '../Table'
import { Button } from '../Button'
import { PlayIcon } from '../Icons'

type Props = {
    projects: IProject[]
}

export default function ProjectList({ projects }: Props) {
    return (
        <div className="w-full">
            <DefaultTable
                columns={[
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
                        title: 'Last Failure',
                        dataIndex: 'last_failure_at',
                        render: (value) => <p>{value ?? 'N/A'}</p>
                    },
                    {
                        title: 'Action',
                        dataIndex: 'id',
                        render: (value) => (
                            <Button variant="outline" link={`/project/${value}/build`}>
                                <PlayIcon />
                            </Button>
                        )
                    }
                ]}
                dataSources={projects.map((project) => ({
                    id: project.id,
                    name: project.name,
                    last_success_at: project.last_success_at,
                    last_failure_at: project.last_failure_at
                }))}
            />
        </div>
    )
}
