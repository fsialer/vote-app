const PoolDetail = ({ pool, totalVotes }: any) => {
    return (
        <div className="bg-indigo-600 px-8 py-6">
            <h2 className="text-white/80 text-sm font-semibold uppercase tracking-wider mb-1">Pool day</h2>
            <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                {pool.question}
            </h1>
            {totalVotes ? (
                <div className="mt-4 flex items-center text-indigo-100 text-sm">
                    <span className="bg-indigo-500/50 px-3 py-1 rounded-full">{totalVotes} Total votes</span>
                </div>
            ) : null}
        </div>)
}

export default PoolDetail