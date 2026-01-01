import { useEffect, useState } from "react";
import type { IOption } from "../../models/option.interface";
import useGetPool from "../../hooks/useGetPool";
import OptionItem from "../../components/OptionItem";
import PoolDetail from "../../components/PoolDetail";
import Skeleton from "../../components/Skeleton";
import Timer from "../../components/Timer";
import useTotalVotes from "../../hooks/useTotalVotes";
import useWebSocket from "../../hooks/useWebSocket";

type PoolProps = {
    poolId: string;
    question: string;
    active?: boolean;
    dateClosed: string;
    options: IOption[];
}

const ResultSection = ({ poolId }: any) => {

    const [pool, setPool] = useState<PoolProps>({} as PoolProps)
    const { poolInfo, errorInfo } = useGetPool();
    const [isLoading, setIsLoading] = useState(true);
    const { quantityVotes, error } = useTotalVotes();
    useEffect(() => {
        console.log(poolId);
        if (poolId) {
            fetchData(poolId);
            const ws = useWebSocket(poolId);

            ws.onmessage = (e) => {
                const data = JSON.parse(e.data);
                console.log("RESULTADOS:", data);
                setPool((prev) => {
                    if (!prev.options) return prev;
                    const newOptions = prev.options.map((option) => {
                        const newVote = Array.isArray(data)
                            ? data.find((d: any) => d.optionId === option.optionId)
                            : null;

                        return {
                            ...option,
                            votes: newVote ? newVote.votes : option.votes,
                        };
                    });
                    return { ...prev, options: newOptions };
                });
            };

            return () => {
                ws.close();
            };
        }
    }, [poolId]);

    const fetchData = async (id: string) => {
        setIsLoading(true);
        try {
            const [poolData, votesData] = await Promise.all([
                poolInfo(id),
                quantityVotes()
            ])

            if (poolData) {
                if (votesData) {
                    poolData.options = poolData.options?.map((opt: IOption) => {
                        const vote = (votesData as any[]).find((v: { optionId: string; votes: number }) => v.optionId === opt.optionId);
                        return {
                            ...opt,
                            votes: vote ? vote.votes : (opt.votes || 0)
                        }
                    })
                }
                setPool(poolData)
            }
        } finally {
            setIsLoading(false);
        }
    }
    const totalVotes = pool.options ? pool.options.reduce((acc: number, curr: IOption) => acc + (curr.votes || 0), 0) : 0;

    if (isLoading) {
        return (
            <div>
                <div className="min-h-screen py-10 px-4">
                    <div className="mb-6 max-w-3xl mx-auto">
                        <Skeleton height={80} width="100%" className="rounded-xl" />
                    </div>
                    <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
                        <div className="p-8">
                            {/* Header Skeleton */}
                            <div className="mb-8 text-center">
                                <Skeleton height={32} width="80%" className="mx-auto mb-4" />
                                <Skeleton height={20} width="40%" className="mx-auto" />
                            </div>

                            {/* Result Bars Skeletons */}
                            <div className="space-y-6">
                                {[1, 2, 3].map((i) => (
                                    <div key={i}>
                                        <div className="flex justify-between mb-2">
                                            <Skeleton height={20} width="30%" />
                                            <Skeleton height={20} width="10%" />
                                        </div>
                                        <Skeleton height={24} className="w-full rounded-full" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div>
            <div className="min-h-screen py-10 px-4">
                <Timer pool={pool} />
                <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
                    <PoolDetail pool={pool} totalVotes={totalVotes} />
                    <div className="p-8">
                        <div className="space-y-6 mb-8">
                            {pool.options && (pool.options.map((option: IOption, index: number) => {
                                const percentage = totalVotes > 0 ? ((option.votes || 0) / totalVotes) * 100 : 0;
                                return (
                                    <OptionItem key={`pool-option-${index}`} option={option} percentage={percentage} index={index} />
                                )
                            }))}
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default ResultSection