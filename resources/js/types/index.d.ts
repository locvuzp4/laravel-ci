export interface User {
    id: number
    name: string
    email: string
    email_verified_at: string
}

export interface IProject {
    id: number
    name: string
    created_at: Date
}

export type PageProps<T extends Record<string, unknown> = Record<string, unknown>> = T & {
    auth: {
        user: User
    }
    projects: {
        data: IProject[]
        current_page: number
        per_page: number
        total: number
    }
}
