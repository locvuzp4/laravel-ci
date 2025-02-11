import { PlusIcon } from '@/Components/Icons'
import SideItem from '@/Components/Layout/Sidebar/SideItem'
import { SideMenu, SideSection } from '@/Components/Layout/Sidebar/SideSection'

export default function HomeSideBar() {
    return (
        <SideSection>
            <SideMenu className="font-medium">
                <SideItem
                    icon={<PlusIcon />}
                    title="New pull request"
                    href="/pull-request/create"
                    routeName="pull-request.create"
                />
            </SideMenu>
        </SideSection>
    )
}
