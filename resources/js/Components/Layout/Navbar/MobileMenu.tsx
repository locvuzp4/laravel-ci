import NavLink from '@/Components/Layout/Navbar/NavLink'

type Props = {
    username: string
    email: string
}

export default function MobileMenu({ username, email }: Props) {
    return (
        <>
            <div className="pt-2 pb-3 space-y-1">
                <NavLink responsive href={route('dashboard')} active={route().current('dashboard')}>
                    Dashboard
                </NavLink>
            </div>

            <div className="pt-4 pb-1 border-t border-gray-200">
                <div className="px-4">
                    <div className="font-medium text-base text-gray-800">{username}</div>
                    <div className="font-medium text-sm text-gray-500">{email}</div>
                </div>

                <div className="mt-3 space-y-1">
                    <NavLink responsive href={route('profile.edit')}>
                        Profile
                    </NavLink>
                    <NavLink responsive method="post" href={route('logout')} as="button">
                        Log Out
                    </NavLink>
                </div>
            </div>
        </>
    )
}
