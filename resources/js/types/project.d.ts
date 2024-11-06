import { PaginationApiResponse } from './index'

export interface IDeployEvent {
    message: string
}

export interface IProject {
    id: number
    name: string
    last_failed_at: string | null
    last_success_at: string | null
    current_status?: 'success' | 'failed'
    created_at: Date
}

export type BuildStatus = 'pending' | 'success' | 'failed'

export interface IBuildLog {
    id: number
    status: BuildStatus
    display_finished_at: string
    finished_at: string
}

export type ProjectDetailPageProps = {
    project: IProject
    builds: PaginationApiResponse<IBuildLog[]>
    last_build: IBuildLog | null
    last_success_build: IBuildLog | null
    last_failed_build: IBuildLog | null
}

export interface IBuildLogDetail extends IBuildLog {
    output: string
    duration: string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    webhook_payload: any
    project: {
        id: number
        name: string
    }
}

export interface IProjectChangePageProps {
    builds: {
        data: IBuildLogDetail[]
    }
    project: {
        id: number
        name: string
    }
}

export interface IStartBuildResponse {
    message: string
    build_id: number
}

export interface IProjectEditPageProps {
    builds: {
        data: IBuildLogDetail[]
    }
    project: {
        id: number
        name: string
        repository: string
        branch: string
        hostname?: string
        directory: string
        command: string[]
        path?: string
    }
}

// <<<<<<< feature/create-pr
// export interface IManagerProps {
//     id: number
//     email: string
// =======
export interface IProjectCreatePageProps {
    project: {
        id: number
        name: string
        repository: string
        branch: string
        hostname?: string
        directory: string
        command: string[]
        path?: string
    }
// >>>>>>> main
}
