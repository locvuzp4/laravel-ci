import axios from 'axios'

export const startBuild = async (id: number) => {
    try {
        await axios.post('/api/build', {
            project_id: id
        })
    } catch (error) {
        console.error(error)
    }
}
