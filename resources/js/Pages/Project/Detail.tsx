import React, { useState } from 'react'
import { Head, usePage } from '@inertiajs/react'

import { PageProps, ProjectDetailPageProps } from '@/types'
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import JenkinsDropdown from '@/Components/JenkinsDropdown'
import { ArrowDownIcon, PenIcon, RoundSuccessIcon } from '@/Components/Icons'

export default function ProductDetail({ project }: ProjectDetailPageProps) {
    const user = usePage<PageProps>().props.auth.user
    const [isShowJenkinsDropdown, setIsShowJenkinsDropdown] = useState(false)

    const showJenkinsDropdown = (value: boolean) => {
        setIsShowJenkinsDropdown(!value)
    }

    return (
        <AuthenticatedLayout
            user={user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">{project.name}</h2>}
        >
            <Head title={project.name} />

            <div className="flex font-[600] text-[1.5rem] gap-[1rem]">
                <RoundSuccessIcon className="w-[2rem] h-[2rem]" />
                {project.name}
            </div>

            <div className="flex justify-end text-[0.813rem] font-[500]">
                <a
                    href=""
                    className="flex gap-[1ch] items-center hover:bg-[#f1f1f7] py-[.5rem] px-[.85rem] rounded-[.66rem]"
                >
                    <PenIcon className="w-[1rem]" />
                    Add description
                </a>
            </div>

            <div className="flex justify-end text-[0.813rem] font-[500]">
                <a
                    href=""
                    className="flex gap-[1ch] items-center bg-[#f7f7fa] hover:bg-[#f1f1f7] py-[.5rem] px-[.85rem] rounded-[.66rem]"
                >
                    Disable Project
                </a>
            </div>

            <h2 className="text-[1.35rem] font-[650] mb-[1.75rem]">Permalinks</h2>

            <ul className="my-[0.875rem] pl-[2.5rem] list-disc text-[0.875rem] font-[500]">
                <li>
                    <div className="flex">
                        <a href="lastBuild/" className="hover:underline text-[rgb(0,111,230)]">
                            Last build (#143), 16 days ago
                        </a>
                        <button
                            data-href="https://jenkins.dev.yopaz.com/job/asahi-intecc-food/lastBuild/"
                            aria-expanded="false"
                            onClick={() => showJenkinsDropdown(isShowJenkinsDropdown)}
                        >
                            <ArrowDownIcon className="opacity-50" />
                        </button>
                    </div>
                    <JenkinsDropdown isShowJenkinsDropdown={isShowJenkinsDropdown} />
                </li>
            </ul>
        </AuthenticatedLayout>
    )
}
