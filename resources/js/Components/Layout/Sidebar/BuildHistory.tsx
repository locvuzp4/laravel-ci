import React from 'react'

import { CloudIcon, ArrowDownIcon, SearchIcon, RoundSuccessIcon, RoundFailIcon } from '@/Components/Icons'

export default function BuildHistory() {
    return (
        <div className="px-2 border-[#000]">
            <div className="flex text-[.875rem] py-[.65rem]">
                <div className="flex-[1]">
                    <div className="grid grid-cols-[auto,1fr,auto] items-center">
                        <a href="" className="mr-3">
                            <CloudIcon />
                        </a>
                        Build History
                        <a href="/job/asahi-intecc-food/buildTimeTrend" className="underline font-[600]">
                            trend
                        </a>
                    </div>
                </div>
                <a href="/toggleCollapse?paneId=buildHistory" title="collapse" className="ml-[.5rem] flex items-center">
                    <ArrowDownIcon />
                </a>
            </div>

            <div className="mb-3">
                <div className="absolute h-[2.375rem] w-[2.375rem]">
                    <SearchIcon />
                </div>

                <input
                    autoCorrect="off"
                    autoComplete="off"
                    spellCheck="false"
                    placeholder="Filter..."
                    type="search"
                    className="rounded-[.625rem] bg-[rgba(175,175,207,.15)] h-[2.375rem] pl-[2.375rem] w-[100%] border-none focus:ring-0"
                    autoCapitalize="off"
                />
            </div>

            <table className="text-[.875rem] w-[100%]">
                <tbody>
                    <tr className="bg-[rgb(248,248,248)]">
                        <td className="py-2">
                            <div className="flex gap-[.3rem] items-center">
                                <RoundSuccessIcon />

                                <a href="" className="underline">
                                    #123
                                </a>
                            </div>
                            <a
                                href=""
                                className="relative underline pl-[1.25rem] before before:w-[1px] before:h-[13px] before:bg-[#9ba7af] before:absolute before:top-[2.5px] before:left-[.5rem] mt-[5px] inline-block"
                            >
                                19:05, 17 thg 4, 2024
                            </a>
                        </td>
                    </tr>
                    <tr>
                        <td className="py-2">
                            <div className="flex gap-[.3rem] items-center">
                                <RoundFailIcon />

                                <a href="" className="underline">
                                    #123
                                </a>
                            </div>
                            <a
                                href=""
                                className="relative underline pl-[1.25rem] before before:w-[1px] before:h-[13px] before:bg-[#9ba7af] before:absolute before:top-[2.5px] before:left-[.5rem] mt-[5px] inline-block"
                            >
                                19:05, 17 thg 4, 2024
                            </a>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}
