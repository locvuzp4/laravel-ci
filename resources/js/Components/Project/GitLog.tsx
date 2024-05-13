import { GithubIcon, ClockIcon } from '../Icons'

type Props = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    webhook_payload: any
}

export default function GitLog({ webhook_payload }: Props) {
    return (
        <div className="space-y-2">
            <div className="flex items-center gap-4 mt-12">
                <ClockIcon className="w-[3rem] h-[3rem]" />
                <p>
                    Started by
                    <span className="ml-1 font-semibold text-lg">{webhook_payload.pusher.name}</span>
                </p>
            </div>

            <div className="flex items-center gap-4 mt-12">
                <GithubIcon className="w-[3rem] h-[3rem]" />
                <div>
                    <p>
                        <span className="font-semibold">Revision: </span>
                        {webhook_payload.after}
                    </p>
                    <p>
                        <span className="font-semibold">Repository: </span>
                        {webhook_payload.repository.ssh_url}
                    </p>
                </div>
            </div>
        </div>
    )
}
