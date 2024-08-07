import { router } from '@inertiajs/react'

import { startBuild } from '@/Actions/project'

const useStartBuild = () => {
    const onStartBuild = async (projectId: string) => {
        const response = await startBuild(parseInt(projectId))

        if (response) {
            router.replace(`/build/${projectId}/${response.build_id}/log`)
        }
    }

    return [onStartBuild]
}

export default useStartBuild
