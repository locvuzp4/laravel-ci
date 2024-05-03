/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-var */
import { AxiosInstance } from 'axios'
import type Echo from 'laravel-echo'
import { route as ziggyRoute } from 'ziggy-js'

declare global {
    interface Window {
        axios: AxiosInstance
        Pusher: any
        Echo: Echo
    }

    var route: typeof ziggyRoute
}
