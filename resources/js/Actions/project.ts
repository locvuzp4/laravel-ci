import axios from 'axios'

import { IStartBuildResponse } from '@/types/project'

export const startBuild = async (id: number) => {
    try {
        const { data: response } = await axios.post<IStartBuildResponse>('/api/build', {
            project_id: id
        })

        return response
    } catch (error) {
        console.error(error)
    }
}
