import React from 'react'
import { Document, FolderIcon, HtmlIcon, PenIcon, PlayIcon, SettingIcon, TrashIcon } from '@/Components/Icons'
import SideItem from '@/Components/Layout/Sidebar/SideItem'
import BuildHistory from '@/Components/Layout/Sidebar/BuildHistory'
import { SideMenu, SideSection } from '@/Components/Layout/Sidebar/SideSection'

export default function ProjectDetailSideBar() {
    const projectId = route().params.id as string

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

                <SideItem icon={<HtmlIcon />} title="Changes" href="/" routeName="project.edit" />

                <SideItem icon={<FolderIcon />} title="Workspace" href="/" routeName="project.log" />

                <SideItem
                    icon={<PlayIcon />}
                    title="Build Now"
                    href={`/project/${projectId}/build`}
                    routeName="project.build"
                />

                <SideItem icon={<SettingIcon />} title="Configure" href="/" routeName="project.setting" />

                <SideItem icon={<TrashIcon />} title="Delete Project" href="/" routeName="project.delete" />

                <SideItem icon={<PenIcon />} title="Rename" href="/" routeName="project.change" />
            </SideMenu>

            <SideMenu className="rounded-[1rem] border">
                <BuildHistory />
            </SideMenu>
        </SideSection>
    )
}
