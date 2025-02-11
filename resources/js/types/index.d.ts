import { IManagerProps, IProject } from './project'

export interface User {
    id: number
    name: string
    email: string
    email_verified_at: string
}

export interface PaginationApiResponse<T> {
    data: T
    current_page: number
    per_page: number
    total: number
}

export type PageProps<T extends Record<string, unknown> = Record<string, unknown>> = T & {
    auth: {
        user: User
    }
    projects: PaginationApiResponse<IProject[]>
    managers: IManagerProps[]
    noManagers?: boolean
}
