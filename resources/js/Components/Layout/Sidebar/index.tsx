import HomeSideBar from './HomeSideBar'
import ProjectDetailSideBar from './ProjectDetailSidebar'

export default function Sidebar() {
    const currentRoute = route().current()

    if (currentRoute === 'project.detail') return <ProjectDetailSideBar />

    return <HomeSideBar />
}
