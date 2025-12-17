import Logo from "../../components/Logo"

const HeaderSection = () => {
    return (
        <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/70 border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex-shrink-0 flex items-center gap-2">
                        <Logo />
                    </div>
                </div>
            </div>
        </header>
    )
}

export default HeaderSection