import React from 'react'
import { Link } from '@inertiajs/react'

import { IBuildLog } from '@/types/project'
import { CloudIcon, ArrowDownIcon, SearchIcon, RoundSuccessIcon, RoundFailIcon } from '@/Components/Icons'

function BuildHistoryItem({ projectId, build }: { projectId: string; build: IBuildLog }) {
    return (
        <tr>
            <td className="py-2">
                <div className="flex gap-[.3rem] items-center font-semibold">
                    {build.status === 'success' ? <RoundSuccessIcon /> : <RoundFailIcon />}

                    <Link href={`/build/${projectId}/${build.id}`} className="underline">
                        #{build.id}
                    </Link>
                </div>
                <Link
                    href={`/build/${projectId}/${build.id}`}
                    className="relative underline pl-[1.25rem] before before:w-[1px] before:h-[13px] before:bg-[#9ba7af] before:absolute before:top-[2.5px] before:left-[.5rem] mt-[5px] inline-block"
                >
                    {build.display_finished_at}
                </Link>
            </td>
        </tr>
    )
}

type Props = {
    projectId: string
    builds: IBuildLog[]
}

export default function BuildHistory({ projectId, builds }: Props) {
    return (
        <div className="px-2 border-[#000] pb-[.65rem]">
            <div className="flex text-[.875rem] py-[.65rem]">
                <div className="flex-[1]">
                    <div className="grid grid-cols-[auto,1fr,auto] items-center">
                        <a href="" className="mr-3">
                            <CloudIcon />
                        </a>
                        Build History
                        <p className="underline font-[600]">trend</p>
                    </div>
                </div>
                <a href="/toggleCollapse?paneId=buildHistory" title="collapse" className="ml-[.5rem] flex items-center">
                    <ArrowDownIcon />
                </a>
            </div>

            <div className="mb-3">
                <div className="absolute h-[2.375rem] w-[2.375rem]">
                    <SearchIcon />
                </div>

                <input
                    autoCorrect="off"
                    autoComplete="off"
                    spellCheck="false"
                    placeholder="Filter..."
                    type="search"
                    className="rounded-[.625rem] bg-[rgba(175,175,207,.15)] h-[2.375rem] pl-[2.375rem] w-[100%] border-none focus:ring-0"
                    autoCapitalize="off"
                />
            </div>

            <table className="text-[.875rem] w-[100%]">
                <tbody className="[&>tr:first-child]:bg-[rgb(248,248,248)]">
                    {builds.map((build) => (
                        <BuildHistoryItem key={build.id} projectId={projectId} build={build} />
                    ))}
                </tbody>
            </table>
        </div>
    )
}
