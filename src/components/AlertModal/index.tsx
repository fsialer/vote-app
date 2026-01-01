
type AlertModalProps = {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    message: string;
}

const AlertModal = ({ isOpen, onClose, title, message }: AlertModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 animate-scale-in">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 mb-6">{message}</p>
                <div className="flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 cursor-pointer"
                    >
                        OK
                    </button>
                </div>
            </div>
        </div>
    )
}

export default AlertModal;
