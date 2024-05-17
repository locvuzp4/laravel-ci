import React from 'react'

import { IBuildLog } from '@/types/project'
import { ArrowRightIcon, ConsoleIcon, Document, HtmlIcon, PlayIcon } from '@/Components/Icons'
import SideItem from '@/Components/Layout/Sidebar/SideItem'
import { SideMenu, SideSection } from '@/Components/Layout/Sidebar/SideSection'
import BuildHistory from '@/Components/Layout/Sidebar/BuildHistory'
import useStartBuild from '@/Hooks/useStartBuild'

type Props = {
    builds?: IBuildLog[]
}

export default function BuildSidebar({ builds }: Props) {
    const projectId = route().params.projectId as string
    const buildId = route().params.buildId as string

    const [onStartBuild] = useStartBuild()

    if (!projectId || !buildId) return null

    return (
        <SideSection>
            <SideMenu className="font-medium">
                <SideItem
                    icon={<Document />}
                    title="Status"
                    href={`/build/${projectId}/${buildId}`}
                    routeName="build.detail"
                />

                <SideItem
                    icon={<HtmlIcon />}
                    title="Changes"
                    href={`/build/${projectId}/${buildId}/change`}
                    routeName="build.change"
                />

                <SideItem
                    icon={<ConsoleIcon />}
                    title="Console Output"
                    href={`/build/${projectId}/${buildId}/log`}
                    routeName="build.log"
                />

                <SideItem
                    icon={<PlayIcon />}
                    title="Build Now"
                    href={`/project/${projectId}/build`}
                    routeName="build.start"
                    clickAction={() => onStartBuild(projectId)}
                />

                <SideItem
                    icon={<ArrowRightIcon />}
                    title="Back to Project"
                    href={`/project/${projectId}`}
                    routeName="build.back"
                />
            </SideMenu>

            {builds && (
                <SideMenu className="rounded-[1rem] border">
                    <BuildHistory projectId={projectId} builds={builds} />
                </SideMenu>
            )}
        </SideSection>
    )
}
