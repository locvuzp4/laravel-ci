import { ButtonHTMLAttributes } from 'react'

interface JenkinsDropdownProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    isShowJenkinsDropdown: boolean
}

export default function JenkinsDropdown({ isShowJenkinsDropdown }: JenkinsDropdownProps) {
    return (
        <div
            data-tippy-root
            style={{
                zIndex: 9999,
                visibility: 'visible',
                position: 'absolute',
                inset: '0px auto auto 0px',
                margin: '0px',
                transform: 'translate(615px, 360px)'
            }}
            className={`rounded-[1rem] border p-2 w-[230px] ${isShowJenkinsDropdown ? '' : 'hidden'}`}
        >
            <div
                className="tippy-box"
                data-state="visible"
                tabIndex={-1}
                data-theme="dropdown"
                data-animation="dropdown"
                role="tooltip"
                data-placement="bottom-start"
                style={{ maxWidth: '350px', transitionDuration: '300ms' }}
            >
                <div className="tippy-content" data-state="visible" style={{ transitionDuration: '300ms' }}>
                    <div className="jenkins-dropdown">
                        <a
                            className="flex gap-3 p-2 hover:bg-[#f1f1f7] rounded-[.66rem]"
                            href="/job/asahi-intecc-food/lastBuild/changes"
                        >
                            <div className="">
                                <svg
                                    width="1.1rem"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 512 512"
                                >
                                    <path
                                        fill="none"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={32}
                                        d="M160 368L32 256l128-112M352 368l128-112-128-112M304 96l-96 320"
                                    />
                                </svg>
                            </div>
                            Changes
                        </a>
                        <a
                            className="flex gap-3 p-2 hover:bg-[#f1f1f7] rounded-[.66rem]"
                            href="/job/asahi-intecc-food/lastBuild/console"
                        >
                            <div className="">
                                <svg
                                    width="1.1rem"
                                    className="icon-terminal icon-xlg"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 512 512"
                                >
                                    <title />
                                    <rect
                                        x={32}
                                        y={48}
                                        width={448}
                                        height={416}
                                        rx={48}
                                        ry={48}
                                        fill="none"
                                        stroke="currentColor"
                                        strokeLinejoin="round"
                                        strokeWidth={32}
                                    />
                                    <path
                                        fill="none"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={32}
                                        d="M96 112l80 64-80 64M192 240h64"
                                    />
                                </svg>
                            </div>
                            Console Output
                        </a>
                        <a
                            className="flex gap-3 p-2 hover:bg-[#f1f1f7] rounded-[.66rem]"
                            href="/job/asahi-intecc-food/lastBuild/configure"
                        >
                            <div className="">
                                <svg
                                    width="1.1rem"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 512 512"
                                >
                                    <title />
                                    <path
                                        d="M384 224v184a40 40 0 01-40 40H104a40 40 0 01-40-40V168a40 40 0 0140-40h167.48"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={32}
                                    />
                                    <path
                                        d="M459.94 53.25a16.06 16.06 0 00-23.22-.56L424.35 65a8 8 0 000 11.31l11.34 11.32a8 8 0 0011.34 0l12.06-12c6.1-6.09 6.67-16.01.85-22.38zM399.34 90L218.82 270.2a9 9 0 00-2.31 3.93L208.16 299a3.91 3.91 0 004.86 4.86l24.85-8.35a9 9 0 003.93-2.31L422 112.66a9 9 0 000-12.66l-9.95-10a9 9 0 00-12.71 0z"
                                        fill="currentColor"
                                    />
                                </svg>
                            </div>
                            Edit Build Information
                        </a>
                        <a
                            className="flex gap-3 p-2 hover:bg-[#f1f1f7] rounded-[.66rem]"
                            href="/job/asahi-intecc-food/lastBuild/confirmDelete"
                        >
                            <div className="">
                                <svg
                                    width="1.1rem"
                                    className="icon-edit-delete icon-md"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 512 512"
                                >
                                    <title />
                                    <path
                                        d="M112 112l20 320c.95 18.49 14.4 32 32 32h184c17.67 0 30.87-13.51 32-32l20-320"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={32}
                                    />
                                    <path
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeMiterlimit={10}
                                        strokeWidth={32}
                                        d="M80 112h352"
                                    />
                                    <path
                                        d="M192 112V72h0a23.93 23.93 0 0124-24h80a23.93 23.93 0 0124 24h0v40M256 176v224M184 176l8 224M328 176l-8 224"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={32}
                                    />
                                </svg>
                            </div>
                            Delete build ‘#143’
                        </a>
                        <a
                            className="flex gap-3 p-2 hover:bg-[#f1f1f7] rounded-[.66rem]"
                            href="/job/asahi-intecc-food/lastBuild/git"
                        >
                            <div className="">
                                <svg
                                    width="1.1rem"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 92 92"
                                >
                                    <path
                                        fill="currentColor"
                                        d="M90.156 41.965 50.036 1.848a5.913 5.913 0 0 0-8.368 0l-8.332 8.332 10.566 10.566a7.03 7.03 0 0 1 7.23 1.684 7.043 7.043 0 0 1 1.673 7.277l10.183 10.184a7.026 7.026 0 0 1 7.278 1.672 7.04 7.04 0 0 1 0 9.957 7.045 7.045 0 0 1-9.961 0 7.038 7.038 0 0 1-1.532-7.66l-9.5-9.497V59.36a7.04 7.04 0 0 1 1.86 11.29 7.04 7.04 0 0 1-9.957 0 7.04 7.04 0 0 1 0-9.958 7.034 7.034 0 0 1 2.308-1.539V33.926a7.001 7.001 0 0 1-2.308-1.535 7.049 7.049 0 0 1-1.516-7.7L29.242 14.273 1.734 41.777a5.918 5.918 0 0 0 0 8.371L41.855 90.27a5.92 5.92 0 0 0 8.368 0l39.933-39.934a5.925 5.925 0 0 0 0-8.371"
                                    />
                                </svg>
                            </div>
                            Git Build Data
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}
