import { RoundDisableIcon, RoundFailIcon, RoundSuccessIcon } from '@/Components/Icons'

type Props = {
    status?: 'success' | 'failed' | 'pending'
    className?: string
}

export default function ProjectStatus({ status, className }: Props) {
    if (status === 'success') return <RoundSuccessIcon className={className} />

    if (status === 'failed') return <RoundFailIcon className={className} />

    return <RoundDisableIcon className={className} />
}
