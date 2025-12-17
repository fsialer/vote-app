import { useNavigate } from "react-router";

const Error404 = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
            <div className="text-center space-y-6 max-w-lg">
                <h1 className="text-9xl font-bold text-indigo-600">404</h1>
                <h2 className="text-3xl font-bold text-gray-900 tracking-tight sm:text-4xl">
                    Page not found
                </h2>
                <p className="text-lg text-gray-500">
                    Sorry, we couldn't find the page you're looking for. It might have been moved or doesn't exist.
                </p>

                <div className="pt-6">
                    <button
                        onClick={() => navigate('/')}
                        className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full text-white bg-indigo-600 hover:bg-indigo-700 transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                        Go back home
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Error404;