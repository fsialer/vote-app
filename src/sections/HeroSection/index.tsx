const HeroSection = () => {
    return (
        <section className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24">
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
                <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium text-brand-600 bg-brand-50 mb-8 border border-brand-100">
                    🚀 Fast, simple, ephemeral
                </div>
                <div className="max-w-2xl">
                    <h2 className="text-5xl md:text-7xl font-display font-medium text-gray-900 tracking-tight leading-11 mb-6">
                        Disposable polls for <br className="hidden md:block" />
                        <span className="text-brand-600">quick decisions.</span>
                    </h2>
                    <p className="max-w-2xl text-lg md:text-xl text-gray-600 leading-relaxed mb-10">
                        Create instant polls without registration.
                        Share the link, get votes, and everything disappears in 24 hours.
                        Simple as that.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                    <button className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-white bg-brand-600 hover:bg-brand-700 rounded-xl transition-colors shadow-lg shadow-brand-500/20 active:translate-y-0.5">
                        Create Poll
                    </button>
                    <button className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-gray-700 bg-white hover:bg-gray-50 border border-gray-200 rounded-xl transition-colors active:translate-y-0.5">
                        Learn more
                    </button>
                </div>
            </div>

            {/* Background decoration */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-[800px] h-[800px] opacity-30 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-200 to-purple-200 rounded-full blur-3xl mix-blend-multiply animate-blob"></div>
            </div>
        </section>
    )
}

export default HeroSection;