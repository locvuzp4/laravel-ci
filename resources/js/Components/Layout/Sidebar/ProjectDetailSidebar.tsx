import React from 'react'
import { router } from '@inertiajs/react'

import { Document, PlayIcon, SettingIcon, TrashIcon } from '@/Components/Icons'
import SideItem from '@/Components/Layout/Sidebar/SideItem'
import BuildHistory from '@/Components/Layout/Sidebar/BuildHistory'
import { SideMenu, SideSection } from '@/Components/Layout/Sidebar/SideSection'
import { IBuildLog } from '@/types/project'
import { startBuild } from '@/Actions/project'

export default function ProjectDetailSideBar({ builds }: { builds?: IBuildLog[] }) {
    const projectId = route().params.id as string

    const onStartBuild = async () => {
        const response = await startBuild(parseInt(projectId))

        if (response) {
            router.replace(`/build/${projectId}/${response.build_id}/log`)
        }
    }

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

                {/* <SideItem icon={<HtmlIcon />} title="Changes" href="/" routeName="project.edit" /> */}

                {/* <SideItem icon={<FolderIcon />} title="Workspace" href="/" routeName="project.log" /> */}

                <SideItem
                    icon={<PlayIcon />}
                    title="Build Now"
                    href={`/project/${projectId}/build`}
                    routeName="project.build"
                    clickAction={onStartBuild}
                />

                <SideItem icon={<SettingIcon />} title="Configure" href="/" routeName="project.setting" />

                <SideItem icon={<TrashIcon />} title="Delete Project" href="/" routeName="project.delete" />

                {/* <SideItem icon={<PenIcon />} title="Rename" href="/" routeName="project.change" /> */}
            </SideMenu>

            {builds && (
                <SideMenu className="rounded-[1rem] border">
                    <BuildHistory projectId={projectId} builds={builds} />
                </SideMenu>
            )}
        </SideSection>
    )
}
