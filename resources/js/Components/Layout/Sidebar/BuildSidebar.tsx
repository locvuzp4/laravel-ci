import React from 'react'

import { ArrowRightIcon, ConsoleIcon, Document, TrashIcon } from '@/Components/Icons'
import SideItem from '@/Components/Layout/Sidebar/SideItem'
import { SideMenu, SideSection } from '@/Components/Layout/Sidebar/SideSection'

export default function BuildSidebar() {
    const projectId = route().params.projectId as string
    const buildId = route().params.buildId as string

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
                    icon={<ConsoleIcon />}
                    title="Console Output"
                    href={`/build/${projectId}/${buildId}/log`}
                    routeName="build.log"
                />

                <SideItem icon={<TrashIcon />} title="Delete build" href="/" routeName="build.delete" />

                <SideItem
                    icon={<ArrowRightIcon />}
                    title="Back to Project"
                    href={`/project/${projectId}`}
                    routeName="build.back"
                />
            </SideMenu>
        </SideSection>
    )
}
