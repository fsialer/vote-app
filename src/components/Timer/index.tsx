import { useEffect, useState } from "react"

const Timer = ({ pool }: any) => {
    const [isActive, setIsActive] = useState(true)
    const [timeRemaining, setTimeRemaining] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    })

    useEffect(() => {
        const calculateTimeRef = () => {
            if (!pool?.dateClosed) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
            const now = new Date().getTime();
            const dateString = pool.dateClosed.endsWith("Z") ? pool.dateClosed : `${pool.dateClosed}Z`;
            const end = new Date(dateString).getTime();
            const distance = end - now;

            if (distance <= 0) {
                setIsActive(false);
                return { days: 0, hours: 0, minutes: 0, seconds: 0 };
            }

            return {
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((distance % (1000 * 60)) / 1000)
            };
        }

        // Initial call to avoid delay
        setTimeRemaining(calculateTimeRef());

        const timer = setInterval(() => {
            setTimeRemaining(calculateTimeRef());
        }, 1000)

        // Cleanup
        return () => clearInterval(timer)
    }, [pool.dateClosed])

    if (!isActive) {
        return (
            <div className="mb-6 max-w-3xl mx-auto">
                <div className="p-6 bg-gray-100 rounded-3xl border border-gray-200 flex items-center justify-between shadow-inner">
                    <div className="flex items-center gap-4">
                        <div className="bg-gray-300 p-3 rounded-full">
                            <svg className="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-800">Voting Closed</h3>
                            <p className="text-gray-500 text-sm">This pool is no longer accepting votes.</p>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="mb-8 max-w-3xl mx-auto">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden relative border border-gray-100">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
                <div className="p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">

                    {/* Status Section */}
                    <div className="flex items-center gap-4 w-full md:w-auto">
                        <div className="relative flex-shrink-0">
                            <div className="w-3 h-3 bg-green-500 rounded-full animate-ping absolute top-0 left-0 opacity-75"></div>
                            <div className="w-3 h-3 bg-green-500 rounded-full relative z-10 border-2 border-white shadow-sm"></div>
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900 leading-tight">Voting Active</h2>
                            <p className="text-sm text-gray-500">
                                Ends: <span className="font-medium text-gray-700">{pool?.dateClosed ? new Date(pool.dateClosed.endsWith("Z") ? pool.dateClosed : `${pool.dateClosed}Z`).toLocaleString() : 'N/A'}</span>
                            </p>
                        </div>
                    </div>

                    {/* Countdown Section */}
                    <div className="flex gap-2 md:gap-3 text-center">
                        {timeRemaining.days > 0 && (
                            <TimeBox value={timeRemaining.days} label="Days" />
                        )}
                        <TimeBox value={timeRemaining.hours} label="Hours" />
                        <TimeBox value={timeRemaining.minutes} label="Mins" />
                        <TimeBox value={timeRemaining.seconds} label="Secs" />
                    </div>
                </div>
            </div>
        </div>
    )
}

const TimeBox = ({ value, label }: { value: number, label: string }) => (
    <div className="flex flex-col items-center">
        <div className="w-14 h-14 md:w-16 md:h-16 bg-gray-900 rounded-xl flex items-center justify-center mb-1 shadow-lg transform transition-all hover:scale-105 hover:bg-gray-800 border border-gray-700">
            <span className="text-xl md:text-2xl font-mono font-bold text-white tabular-nums">
                {value.toString().padStart(2, '0')}
            </span>
        </div>
        <span className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-wider">{label}</span>
    </div>
)

export default Timer