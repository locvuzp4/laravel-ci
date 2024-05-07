import React from 'react'
import { HomeIcon, PlusIcon } from '@/Components/Icons'
import SideItem from '@/Components/Layout/Sidebar/SideItem'
import { SideMenu, SideSection } from '@/Components/Layout/Sidebar/SideSection'

export default function HomeSideBar() {
    return (
        <SideSection>
            <SideMenu className="font-medium">
                <SideItem icon={<HomeIcon />} title="Dashboard" href="/dashboard" routeName="dashboard" />
                <SideItem icon={<PlusIcon />} title="New project" href="/project/create" routeName="project.create" />
            </SideMenu>
        </SideSection>
    )
}
