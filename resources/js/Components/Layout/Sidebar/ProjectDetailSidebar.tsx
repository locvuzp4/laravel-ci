import React from 'react'

import { CloneIcon, Document, HtmlIcon, PlayIcon, SettingIcon } from '@/Components/Icons'
import SideItem from '@/Components/Layout/Sidebar/SideItem'
import BuildHistory from '@/Components/Layout/Sidebar/BuildHistory'
import { SideMenu, SideSection } from '@/Components/Layout/Sidebar/SideSection'
import { IBuildLog } from '@/types/project'
import useStartBuild from '@/Hooks/useStartBuild'
import SideItemBlankLink from './SideItemBlankLink'

export default function ProjectDetailSideBar({ builds }: { builds?: IBuildLog[] }) {
    const projectId = route().params.id as string

    const [onStartBuild] = useStartBuild()

    if (!projectId) return null

    return (
        <SideSection>
            <SideMenu className="font-medium">
                <SideItem
                    icon={<Document />}
                    title="Status"
                    href={`/project/${projectId}`}
                    routeName="project.detail"
                />

                <SideItem
                    icon={<HtmlIcon />}
                    title="Changes"
                    href={`/project/${projectId}/change`}
                    routeName="project.change"
                />

                <SideItem
                    icon={<PlayIcon />}
                    title="Build Now"
                    href={`/project/${projectId}/build`}
                    routeName="project.build"
                    clickAction={() => onStartBuild(projectId)}
                />

                <SideItem
                    icon={<SettingIcon />}
                    title="Configure"
                    href={`/project/${projectId}/edit`}
                    routeName="project.edit"
                />

                <SideItemBlankLink
                    icon={<CloneIcon />}
                    title="Create Clone"
                    href={`/project/create?fromProjectId=${projectId}`}
                    routeName="project.create"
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
