import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Head } from '@inertiajs/react'
import { PageProps } from '@/types'
import JenkinsDropdown from '@/Components/JenkinsDropdown'
import { useState } from 'react'

export default function ProductDetail({ auth }: PageProps) {
    const [isShowJenkinsDropdown, setIsShowJenkinsDropdown] = useState(false)

    const showJenkinsDropdown = (value: boolean) => {
        setIsShowJenkinsDropdown(!value)
    }

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">ProductDetail</h2>}
        >
            <Head title="ProductDetail" />
            {/* <>{console.log('==> all project', projects)}</> */}

            <div className="flex">
                <div className="mt-8 w-[21.25rem] mx-[.75rem]">
                    <div className="text-[.9rem] flex flex-col gap-[5px] mb-[1.75rem] font-[500]">
                        <a
                            href=""
                            className="py-[.55rem] px-[.7rem] flex gap-[.75rem] rounded-[.66rem] bg-[#eeeef4] font-[600]"
                        >
                            <span className="w-[1.375rem] h-[1.375rem]">
                                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                    <title />
                                    <rect
                                        x={96}
                                        y={48}
                                        width={320}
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
                                        d="M176 128h160M176 208h160M176 288h80"
                                    />
                                </svg>
                            </span>
                            Status
                        </a>
                        <a href="" className="py-[.55rem] px-[.7rem] flex gap-[.75rem] rounded-[.66rem]">
                            <span className="w-[1.375rem] h-[1.375rem]">
                                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                    <path
                                        fill="none"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={32}
                                        d="M160 368L32 256l128-112M352 368l128-112-128-112M304 96l-96 320"
                                    />
                                </svg>
                            </span>
                            Changes
                        </a>
                        <a href="" className="py-[.55rem] px-[.7rem] flex gap-[.75rem] rounded-[.66rem]">
                            <span className="w-[1.375rem] h-[1.375rem]">
                                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                    <title />
                                    <path
                                        d="M440 432H72a40 40 0 01-40-40V120a40 40 0 0140-40h75.89a40 40 0 0122.19 6.72l27.84 18.56a40 40 0 0022.19 6.72H440a40 40 0 0140 40v240a40 40 0 01-40 40zM32 192h448"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={32}
                                    />
                                </svg>
                            </span>
                            Workspace
                        </a>
                        <a href="" className="py-[.55rem] px-[.7rem] flex gap-[.75rem] rounded-[.66rem]">
                            <span className="w-[1.375rem] h-[1.375rem]">
                                <svg
                                    className="icon-clock icon-md"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 512 512"
                                >
                                    <title />
                                    <path
                                        d="M112,111V401c0,17.44,17,28.52,31,20.16l247.9-148.37c12.12-7.25,12.12-26.33,0-33.58L143,90.84C129,82.48,112,93.56,112,111Z"
                                        style={{
                                            fill: 'none',
                                            stroke: 'currentColor',
                                            strokeMiterlimit: 10,
                                            strokeWidth: '32px'
                                        }}
                                    />
                                </svg>
                            </span>
                            Build Now
                        </a>
                        <a href="" className="py-[.55rem] px-[.7rem] flex gap-[.75rem] rounded-[.66rem]">
                            <span className="w-[1.375rem] h-[1.375rem]">
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 512 512"
                                    version="1.1"
                                    xmlns="http://www.w3.org/2000/svg"
                                    xmlnsXlink="http://www.w3.org/1999/xlink"
                                >
                                    <g stroke="none" strokeWidth={1} fill="none" fillRule="evenodd">
                                        <g
                                            transform="translate(50.378500, 42.000000)"
                                            stroke="currentColor"
                                            strokeWidth={32}
                                        >
                                            <path d="M211.9115,150.31 C185.005783,147.652748 159.332619,162.189611 147.769706,186.628874 C136.206793,211.068138 141.24875,240.137201 160.366525,259.254975 C179.484299,278.37275 208.553362,283.414707 232.992626,271.851794 C257.431889,260.288881 271.968752,234.615717 269.3115,207.71 C266.263249,177.360931 242.260569,153.358251 211.9115,150.31 L211.9115,150.31 Z M410.9165,277.125 C411.707607,281.564887 410.903766,286.141508 408.647035,290.04607 L372.853966,351.97469 C370.607176,355.862053 367.040281,358.81433 362.8015,360.295 C358.482479,361.803699 353.868429,362.272089 349.334332,361.662103 L320.522752,357.785994 C299.879684,355.00882 279.988607,366.61094 272.243485,385.946453 L261.688643,412.296365 C259.969284,416.588704 257.239668,420.402837 253.7315,423.415 C250.285888,426.373452 245.894629,428 241.353189,428 L169.796876,428 C165.308275,428 160.960823,426.431216 157.5065,423.565 C153.996701,420.652754 151.25415,416.924675 149.518855,412.70702 L138.358864,385.582532 C130.453683,366.368896 110.519057,354.968685 89.9503733,357.89869 L61.8696222,361.898788 C57.3434346,362.543543 52.7286498,362.09476 48.4115003,360.59 C44.1729946,359.112652 40.6059709,356.162306 38.3598585,352.276117 L2.56596537,290.34607 C0.309233973,286.441508 -0.494606827,281.864887 0.296500273,277.425 C1.10103427,272.909758 2.99390287,268.65863 5.81124857,265.039618 L23.4896432,242.330895 C36.4067894,225.738218 36.3997393,202.490855 23.4725314,185.906016 L5.73914207,163.155131 C2.93726987,159.560495 1.06449867,155.330725 0.286500273,150.84 C-0.479118527,146.420732 0.330889273,141.87293 2.57525137,137.989769 L38.3890342,76.0253095 C40.6358245,72.1379474 44.2027191,69.1856702 48.4415003,67.705 C52.7614677,66.1959703 57.3747149,65.7192136 61.9119868,66.3128907 L91.2373143,70.1499486 C111.792442,72.839474 131.546967,61.2195013 139.18365,41.9470371 L149.578712,15.7133384 C151.281675,11.4156234 154.004147,7.5964633 157.5115,4.585 C160.957112,1.6265481 165.348371,0 169.889811,0 L241.446124,0 C245.934725,0 250.282177,1.5687841 253.7365,4.435 C257.245602,7.3466683 259.982278,11.0789954 261.704008,15.3012287 L272.612929,42.053395 C280.490247,61.3711009 300.470109,72.8820729 321.133157,70.007291 L349.370217,66.0787615 C353.899388,65.4486329 358.513486,65.904939 362.8315,67.41 C367.070006,68.8873483 370.637029,71.837694 372.883142,75.7238833 L408.677035,137.65393 C410.933766,141.558492 411.737607,146.135113 410.9465,150.575 C410.140427,155.098876 408.314604,159.379748 405.607548,163.092841 L385.561411,190.588825 C373.755974,206.781577 374.583692,228.954539 387.563545,244.222054 L405.168289,264.929585 C408.130553,268.41394 410.114244,272.622543 410.9165,277.125 Z" />
                                        </g>
                                    </g>
                                </svg>
                            </span>
                            Configure
                        </a>
                        <a href="" className="py-[.55rem] px-[.7rem] flex gap-[.75rem] rounded-[.66rem]">
                            <span className="w-[1.375rem] h-[1.375rem]">
                                <svg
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
                            </span>
                            Delete Project
                        </a>
                        <a href="" className="py-[.55rem] px-[.7rem] flex gap-[.75rem] rounded-[.66rem]">
                            <span className="w-[1.375rem] h-[1.375rem]">
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 512 512"
                                    version="1.1"
                                    xmlns="http://www.w3.org/2000/svg"
                                    xmlnsXlink="http://www.w3.org/1999/xlink"
                                >
                                    <title />
                                    <g stroke="none" strokeWidth={1} fill="none" fillRule="evenodd">
                                        <path
                                            d="M399.608914,57 C413.784791,57 427.960684,62.4078333 438.776426,73.2235621 C449.592141,84.0392638 455,98.2149574 455,112.390686 C455,126.566468 449.592105,140.742274 438.776426,151.558078 L438.776426,151.558078 L191.040603,399.293596 C182.232434,408.101755 171.575528,414.840664 159.841736,419.022244 L159.841736,419.022244 L58.9309718,454.983885 C58.3980325,455.005817 57.9083807,454.793595 57.5574476,454.442654 C57.2063668,454.091565 56.9941379,453.601684 57.0161199,453.068522 L57.0161199,453.068522 L92.977296,352.157786 C97.1588787,340.423838 103.897856,329.766792 112.706129,320.958529 L112.706129,320.958529 L360.441401,73.2235621 C371.257143,62.4078333 385.433036,57 399.608914,57 Z"
                                            stroke="currentColor"
                                            strokeWidth={32}
                                            fillRule="nonzero"
                                        />
                                        <polyline
                                            fill="currentColor"
                                            transform="translate(362.692388, 154.192388) rotate(45.000000) translate(-362.692388, -154.192388) "
                                            points="308.192388 138.192388 359.945436 138.192388 417.192388 138.192388 417.192388 170.192388 360.652543 170.192388 308.192388 170.192388"
                                        />
                                    </g>
                                </svg>
                            </span>
                            Rename
                        </a>
                    </div>
                    <div className="text-[.9rem] flex flex-col gap-[5px] my-[1.75rem] rounded-[1rem] border">
                        <div className="px-2 border-[#000]">
                            <div className="flex text-[.875rem] py-[.65rem]">
                                <div className="flex-[1]">
                                    <div className="grid grid-cols-[auto,1fr,auto] items-center">
                                        <a href="" className="mr-3">
                                            <svg
                                                aria-hidden="true"
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 512 512"
                                                width={24}
                                                height={24}
                                                stroke="rgb(115, 115, 140)"
                                                strokeWidth="36px"
                                            >
                                                <path
                                                    d="M384.8,271.4a80,80,0,1,0-123.55-92"
                                                    fill="transparent"
                                                    stroke="rgb(255, 179, 26)"
                                                />
                                                <path
                                                    d="M90.61,306.85A16.07,16.07,0,0,0,104,293.6C116.09,220.17,169.63,176,232,176c57.93,0,96.62,37.75,112.2,77.74a15.84,15.84,0,0,0,12.2,9.87c50,8.15,91.6,41.54,91.6,99.59C448,422.6,399.4,464,340,464H106c-49.5,0-90-24.7-90-79.2C16,336.33,54.67,312.58,90.61,306.85Z"
                                                    fill="transparent"
                                                />
                                                <line
                                                    x1={464}
                                                    y1={208}
                                                    x2={496}
                                                    y2={208}
                                                    stroke="rgb(255, 179, 26)"
                                                    strokeLinecap="round"
                                                />
                                                <line
                                                    x1={336}
                                                    y1={48}
                                                    x2={336}
                                                    y2={80}
                                                    stroke="rgb(255, 179, 26)"
                                                    strokeLinecap="round"
                                                />
                                                <line
                                                    x1="222.86"
                                                    y1="94.86"
                                                    x2="245.49"
                                                    y2="117.49"
                                                    stroke="rgb(255, 179, 26)"
                                                    strokeLinecap="round"
                                                />
                                                <line
                                                    x1="449.14"
                                                    y1="94.86"
                                                    x2="426.51"
                                                    y2="117.49"
                                                    stroke="rgb(255, 179, 26)"
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                        </a>
                                        Build History
                                        <a
                                            href="/job/asahi-intecc-food/buildTimeTrend"
                                            className="underline font-[600]"
                                        >
                                            trend
                                        </a>
                                    </div>
                                </div>
                                <a
                                    href="/toggleCollapse?paneId=buildHistory"
                                    title="collapse"
                                    className="ml-[.5rem] flex items-center"
                                >
                                    <svg
                                        aria-hidden="true"
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 512 512"
                                        width="1rem"
                                        height="1rem"
                                    >
                                        <title />
                                        <path
                                            fill="none"
                                            stroke="rgb(20, 20, 31)"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={48}
                                            d="M112 184l144 144 144-144"
                                        />
                                    </svg>
                                </a>
                            </div>

                            <div className="mb-3">
                                <div className="absolute h-[2.375rem] w-[2.375rem]">
                                    <svg
                                        aria-hidden="true"
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 512 512"
                                        className="h-[1.1rem] w-[1.1rem] absolute top-[.55rem] left-[.55rem]"
                                    >
                                        <title></title>
                                        <path
                                            d="M221.09 64a157.09 157.09 0 10157.09 157.09A157.1 157.1 0 00221.09 64z"
                                            fill="none"
                                            stroke="currentColor"
                                            stroke-miterlimit="10"
                                            stroke-width="32"
                                        ></path>
                                        <path
                                            fill="none"
                                            stroke="currentColor"
                                            stroke-linecap="round"
                                            stroke-miterlimit="10"
                                            stroke-width="32"
                                            d="M338.29 338.29L448 448"
                                        ></path>
                                    </svg>
                                </div>

                                <input
                                    autocorrect="off"
                                    autocomplete="off"
                                    spellcheck="false"
                                    placeholder="Filter..."
                                    type="search"
                                    className="rounded-[.625rem] bg-[rgba(175,175,207,.15)] h-[2.375rem] pl-[2.375rem] w-[100%] border-none focus:ring-0"
                                    autocapitalize="off"
                                />
                            </div>

                            <table className="text-[.875rem] w-[100%]">
                                <tbody>
                                    <tr className="bg-[rgb(248,248,248)]">
                                        <td className="py-2">
                                            <div className="flex gap-[.3rem] items-center">
                                                <svg
                                                    aria-hidden="true"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 512 512"
                                                    width="1rem"
                                                    height="1rem"
                                                >
                                                    <ellipse
                                                        cx="256"
                                                        cy="256"
                                                        rx="210"
                                                        ry="210"
                                                        fill="none"
                                                        stroke="rgb(30, 166, 75)"
                                                        stroke-linecap="round"
                                                        stroke-miterlimit="10"
                                                        stroke-width="36"
                                                    ></ellipse>
                                                    <path
                                                        d="M336 189L224 323L176 269.4"
                                                        fill="transparent"
                                                        stroke="rgb(30, 166, 75)"
                                                        stroke-width="36"
                                                        stroke-linecap="round"
                                                        stroke-linejoin="round"
                                                    ></path>
                                                </svg>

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
                                                <svg
                                                    aria-hidden="true"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 512 512"
                                                    width="1rem"
                                                    height="1rem"
                                                >
                                                    <ellipse
                                                        cx="256"
                                                        cy="256"
                                                        rx="210"
                                                        ry="210"
                                                        fill="none"
                                                        stroke="rgb(230, 0, 31)"
                                                        stroke-linecap="round"
                                                        stroke-miterlimit="10"
                                                        stroke-width="36"
                                                    ></ellipse>
                                                    <path
                                                        fill="none"
                                                        stroke="rgb(230, 0, 31)"
                                                        stroke-linecap="round"
                                                        stroke-linejoin="round"
                                                        stroke-width="36"
                                                        d="M320 320L192 192M192 320l128-128"
                                                    ></path>
                                                </svg>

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
                    </div>
                </div>

                <div className="p-[1.75rem] flex-[1]">
                    <div className="flex font-[600] text-[1.5rem] gap-[1rem]">
                        <svg
                            tooltip="Success"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 512 512"
                            title="Success"
                            width="2rem"
                        >
                            <ellipse
                                cx="256"
                                cy="256"
                                rx="210"
                                ry="210"
                                fill="none"
                                stroke="rgb(30, 166, 75)"
                                stroke-linecap="round"
                                stroke-miterlimit="10"
                                stroke-width="36"
                            ></ellipse>
                            <path
                                d="M336 189L224 323L176 269.4"
                                fill="transparent"
                                stroke="rgb(30, 166, 75)"
                                stroke-width="36"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            ></path>
                        </svg>
                        asahi-intecc-food
                    </div>

                    <div className="flex justify-end text-[0.813rem] font-[500]">
                        <a
                            href=""
                            className="flex gap-[1ch] items-center hover:bg-[#f1f1f7] py-[.5rem] px-[.85rem] rounded-[.66rem]"
                        >
                            <svg
                                aria-hidden="true"
                                width="1.1rem"
                                height="1.1rem"
                                viewBox="0 0 512 512"
                                version="1.1"
                                xmlns="http://www.w3.org/2000/svg"
                                xmlns:xlink="http://www.w3.org/1999/xlink"
                            >
                                <title></title>
                                <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
                                    <path
                                        d="M399.608914,57 C413.784791,57 427.960684,62.4078333 438.776426,73.2235621 C449.592141,84.0392638 455,98.2149574 455,112.390686 C455,126.566468 449.592105,140.742274 438.776426,151.558078 L438.776426,151.558078 L191.040603,399.293596 C182.232434,408.101755 171.575528,414.840664 159.841736,419.022244 L159.841736,419.022244 L58.9309718,454.983885 C58.3980325,455.005817 57.9083807,454.793595 57.5574476,454.442654 C57.2063668,454.091565 56.9941379,453.601684 57.0161199,453.068522 L57.0161199,453.068522 L92.977296,352.157786 C97.1588787,340.423838 103.897856,329.766792 112.706129,320.958529 L112.706129,320.958529 L360.441401,73.2235621 C371.257143,62.4078333 385.433036,57 399.608914,57 Z"
                                        stroke="currentColor"
                                        stroke-width="32"
                                        fill-rule="nonzero"
                                    ></path>
                                    <polyline
                                        fill="currentColor"
                                        transform="translate(362.692388, 154.192388) rotate(45.000000) translate(-362.692388, -154.192388) "
                                        points="308.192388 138.192388 359.945436 138.192388 417.192388 138.192388 417.192388 170.192388 360.652543 170.192388 308.192388 170.192388"
                                    ></polyline>
                                </g>
                            </svg>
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
                                    <svg
                                        aria-hidden="true"
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 512 512"
                                        width="1rem"
                                        height="1rem"
                                    >
                                        <title />
                                        <path
                                            fill="none"
                                            stroke="#949498"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={48}
                                            d="M112 184l144 144 144-144"
                                        />
                                    </svg>
                                </button>
                            </div>
                            <JenkinsDropdown isShowJenkinsDropdown={isShowJenkinsDropdown} />
                        </li>
                    </ul>
                </div>
            </div>
        </AuthenticatedLayout>
    )
}
