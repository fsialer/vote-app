import { useEffect, useState } from "react";
import type { IOption } from "../../models/option.interface";
import useGetPool from "../../hooks/useGetPool";
import OptionItem from "../../components/OptionItem";
import PoolDetail from "../../components/PoolDetail";

type PoolProps = {
    poolId: string;
    question: string;
    active?: boolean;
    options: IOption[];
}

const ResultSection = ({ poolId }: any) => {

    const [pool, setPool] = useState<PoolProps>({} as PoolProps)
    const { poolInfo, errorInfo } = useGetPool();
    //const ws = useWebSocket();



    useEffect(() => {
        console.log(poolId)
        if (poolId) {
            handleGetPool(poolId)
            // if (pool.active) {
            //     ws.onmessage = e => {
            //         console.log("RESULTADOS:", JSON.parse(e.data));
            //     };
            // }

        }
    }, [poolId])


    const handleGetPool = async (id: string) => {
        const resp = await poolInfo(id)
        console.log(resp)
        if (resp) {
            setPool(resp)
        }
    }
    const totalVotes = pool.options ? pool.options.reduce((acc: number, curr: IOption) => acc + (curr.votes || 0), 0) : 0;
    return (
        <div>
            <div className="min-h-screen py-10 px-4">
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