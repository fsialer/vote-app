
const LoadingModal = ({ isOpen }: { isOpen: boolean }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-8 animate-scale-in flex flex-col items-center">
                <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
                <h3 className="text-xl font-bold text-gray-900 text-center">Creating Poll...</h3>
                <p className="text-gray-500 text-center mt-2">Please wait while we set everything up.</p>
            </div>
        </div>
    )
}

export default LoadingModal;
