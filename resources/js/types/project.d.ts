export interface IDeployEvent {
    message: string
}

export interface IProject {
    id: number
    name: string
    last_failure_at: string | null
    last_success_at: string | null
    created_at: Date
}
