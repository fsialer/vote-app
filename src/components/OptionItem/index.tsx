const OptionItem = ({ option, percentage, index }: any) => {
    return (
        <div key={`pool-option-${index}`} className="relative group">
            {/* Background Bar Container */}
            <div className="relative w-full bg-gray-100 rounded-xl overflow-hidden h-16 border border-gray-100">
                {/* Progress Bar */}
                <div
                    className="absolute top-0 left-0 h-full bg-indigo-100 transition-all duration-1000 ease-out"
                    style={{ width: `${percentage}%` }}
                />

                {/* Content Overlay */}
                <div className="absolute inset-0 flex justify-between items-center px-6">
                    <div className="flex items-center space-x-3 z-10">
                        <div className="w-8 h-8 rounded-full bg-white text-indigo-600 flex items-center justify-center font-bold text-sm shadow-sm border border-indigo-100">
                            {index + 1}
                        </div>
                        <span className="text-lg font-medium text-gray-800">
                            {option.text}
                        </span>
                    </div>

                    <div className="flex flex-col items-end z-10">
                        <span className="text-lg font-bold text-indigo-900">
                            {percentage.toFixed(1)}%
                        </span>
                        <span className="text-xs text-gray-500 font-medium">
                            {option.votes || 0} votos
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OptionItem;