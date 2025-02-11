import { IBuildLog } from '@/types/project'
import HomeSideBar from './HomeSideBar'
import ProjectDetailSideBar from './ProjectDetailSidebar'
import BuildSidebar from './BuildSidebar'
import PullRequestSideBar from './PullRequestSideBar'

export default function Sidebar({ builds }: { builds?: IBuildLog[] }) {
    const currentRoute = route().current()

    if (currentRoute?.includes('pull-request')) return <PullRequestSideBar />

    if (currentRoute?.includes('create')) return <HomeSideBar />

    if (currentRoute?.includes('project')) return <ProjectDetailSideBar builds={builds} />

    if (currentRoute?.includes('build')) return <BuildSidebar builds={builds} />

    return <HomeSideBar />
}
