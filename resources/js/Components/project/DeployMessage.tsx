import { User } from '@/types'
import { IDeployEvent } from '@/types/project'
import { useCallback, useEffect, useRef, useState } from 'react'

type Props = {
    user: User
    projectId: number
}

export default function DeployMessage({ user, projectId }: Props) {
    const bottomRef = useRef<HTMLDivElement>(null)
    const [messages, setMessages] = useState<string[]>([])

    const connectWebSocket = useCallback(() => {
        window.Echo.private(`build.${projectId}`).listen('.deploy.message', async (e: IDeployEvent) => {
            setMessages((prev) => [...prev, e.message])
            bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
        })
    }, [])

    useEffect(() => {
        connectWebSocket()

        return () => {
            window.Echo.leave(`build.${projectId}`)
        }
    }, [])

    if (messages.length < 0) return null

    return (
        <ul className="p-6 rounded-md bg-slate-300 max-h-[65vh] overflow-y-auto">
            {messages.map((each, index) => (
                <li key={index}>{each}</li>
            ))}
            <div ref={bottomRef} />
        </ul>
    )
}
