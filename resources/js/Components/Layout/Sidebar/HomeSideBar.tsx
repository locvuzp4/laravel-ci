import React from 'react'
import { HomeIcon, PlusIcon } from '@/Components/Icons'
import SideItem from '@/Components/Layout/Sidebar/SideItem'
import { SideMenu, SideSection } from '@/Components/Layout/Sidebar/SideSection'

export default function HomeSideBar() {
    return (
        <SideSection>
            <SideMenu className="font-medium">
                <SideItem icon={<HomeIcon />} title="Dashboard" href="/" routeName="dashboard" />
                <SideItem icon={<PlusIcon />} title="New project" href="/" routeName="project.create" disabled />
            </SideMenu>
        </SideSection>
    )
}
