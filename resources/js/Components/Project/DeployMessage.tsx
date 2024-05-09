import { cn } from '@/lib/utils'
import { IDeployEvent } from '@/types/project'
import { router } from '@inertiajs/react'
import { useCallback, useEffect, useRef, useState } from 'react'

type Props = {
    buildId: number
}

export function DeployMessageWrapper({ children, className }: { children: React.ReactNode; className?: string }) {
    return <div className={cn('p-6 rounded-md bg-slate-300 max-h-[65vh] overflow-y-auto', className)}>{children}</div>
}

export default function DeployMessage({ buildId }: Props) {
    const bottomRef = useRef<HTMLDivElement>(null)
    const [messages, setMessages] = useState<string[]>([])

    const connectWebSocket = useCallback(() => {
        window.Echo.private(`build.${buildId}`).listen('.deploy.message', async (e: IDeployEvent) => {
            if (e.message === 'Done') {
                router.reload()
            }

            setMessages((prev) => [...prev, e.message])
            bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
        })
    }, [])

    useEffect(() => {
        connectWebSocket()

        return () => {
            window.Echo.leave(`build.${buildId}`)
        }
    }, [])

    if (messages.length < 0) return null

    return (
        <div className="p-6 rounded-md bg-slate-300 max-h-[65vh] overflow-y-auto">
            {messages.map((each, index) => (
                <p key={index}>{each}</p>
            ))}
            <div ref={bottomRef} />
        </div>
    )
}
