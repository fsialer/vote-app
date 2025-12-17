
type SuccessModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onViewResults: () => void;
    title?: string;
    message?: string;
}

const SuccessModal = ({ isOpen, onClose, onViewResults, title = "Success!", message = "Action completed successfully." }: SuccessModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 animate-scale-in text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 mb-6">{message}</p>
                <div className="flex flex-col space-y-3">
                    <button
                        onClick={onViewResults}
                        className="w-full px-4 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 cursor-pointer"
                    >
                        See Results
                    </button>
                    <button
                        onClick={onClose}
                        className="w-full px-4 py-3 text-gray-500 hover:text-gray-700 font-medium transition-colors cursor-pointer"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    )
}

export default SuccessModal;
