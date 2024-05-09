import { IBuildLog } from '@/types/project'
import { Link } from '@inertiajs/react'

type Props = {
    status?: string
    projectId: number
    build: IBuildLog
}

export default function BuildLogItem({ status, projectId, build }: Props) {
    return (
        <li>
            <div className="flex">
                <Link
                    href={`/build/${projectId}/${build.id}`}
                    className="hover:underline text-[rgb(0,111,230)] text-base font-semibold transition-all"
                >
                    Last {status && <span>{status}</span>} build (#{build.id}), {build.display_finished_at}
                </Link>
            </div>
        </li>
    )
}
