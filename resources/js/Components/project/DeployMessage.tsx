import { User } from '@/types'
import { IDeployEvent } from '@/types/project'
import { useCallback, useEffect, useState } from 'react'

type Props = {
    user: User
}

export default function DeployMessage({ user }: Props) {
    const [messages, setMessages] = useState<string[]>([])

    const connectWebSocket = useCallback(() => {
        window.Echo.private('channel_for_everyone').listen('.deploy.message', async (e: IDeployEvent) => {
            setMessages((prev) => [...prev, e.message])
        })
    }, [])

    useEffect(() => {
        connectWebSocket()

        return () => {
            window.Echo.leave('channel_for_everyone')
        }
    }, [])

    if (messages.length < 0) return null

    return (
        <ul className="p-6 rounded-md bg-slate-300">
            {messages.map((each, index) => (
                <li key={index}>{each}</li>
            ))}
        </ul>
    )
}
