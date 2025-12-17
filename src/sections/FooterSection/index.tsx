import Logo from "../../components/Logo"

const FooterSection = () => {
    return (
        <footer className="bg-white border-t border-gray-200 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Logo />
                    </div>
                    <div className="text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} VoteTrash. All rights reserved.
                    </div>
                    <div className="flex gap-6">
                        <a href="#" className="text-sm text-gray-500 hover:text-brand-600 transition-colors">Privacy Policy</a>
                        <a href="#" className="text-sm text-gray-500 hover:text-brand-600 transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
export default FooterSection