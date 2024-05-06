import { IProject } from '@/types/project'
import { DefaultTable } from '../Table'
import { Button } from '../Button'
import { startBuild } from '@/Actions/project'

type Props = {
    projects: IProject[]
}

export default function ProjectList({ projects }: Props) {
    const onStartBuild = async (id: number) => {
        await startBuild(id)
    }

    return (
        <div className="w-[60vw] mx-auto mt-4">
            <DefaultTable
                columns={[
                    {
                        title: 'Name',
                        dataIndex: 'name'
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
                            <Button variant="secondary" onClick={() => onStartBuild(value)}>
                                build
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
