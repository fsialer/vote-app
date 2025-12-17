import { useForm } from "react-hook-form";
import VoteForm from "../../components/VoteForm"
import useGetPool from "../../hooks/useGetPool";
import type { IOption } from "../../models/option.interface";
import { useEffect, useState } from "react";
import useVoteCreate from "../../hooks/useVoteCreate";
import { useNavigate } from "react-router";
import PoolDetail from "../../components/PoolDetail";
import ConfirmModal from "../../components/ConfirmModal";
import Message from "../../components/Message";
import SuccessModal from "../../components/SuccessModal";
import Skeleton from "../../components/Skeleton";

type PoolProps = {
    poolId: string;
    question: string;
    options: IOption[];
}

const VoteSection = ({ poolId }: any) => {
    const { register, handleSubmit, reset, formState: { errors, isValid, isSubmitting } } = useForm({ mode: 'onChange' })
    const { poolInfo, errorInfo } = useGetPool();
    const [pool, setPool] = useState<PoolProps>({} as PoolProps)
    const { saveVote, error } = useVoteCreate();
    const navigate = useNavigate();

    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [pendingVote, setPendingVote] = useState<any>(null);
    const [showSuccess, setShowSuccess] = useState(false);

    const [isSending, setIsSending] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        console.log(poolId)
        if (poolId) {
            handleGetPool(poolId)
        }
    }, [poolId])


    const handleGetPool = async (id: string) => {
        setIsLoading(true);
        try {
            const resp = await poolInfo(id)
            console.log(resp)
            if (resp) {
                setPool(resp)
            }
        } finally {
            setIsLoading(false);
        }
    }

    const handleFormSubmit = (data: any) => {
        setPendingVote({
            pool_id: poolId,
            option_id: data.selectedOption
        });
        setIsConfirmOpen(true);
    }

    const handleConfirmVote = async () => {
        if (pendingVote) {
            setIsSending(true);
            try {
                await saveVote(pendingVote);
                setIsSending(false);
                setIsConfirmOpen(false);
                setPendingVote(null);
                reset();
                setShowSuccess(true);
            } catch (error) {
                console.error(error);
                setIsSending(false);
            }
        }
    }

    const handleViewResults = () => {
        navigate(`/result/${poolId}`)
    }

    if (isLoading) {
        return (
            <div className="min-h-screen py-10 px-4">
                <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden p-8">
                    {/* Header Skeleton */}
                    <div className="mb-8">
                        <Skeleton height={24} width="30%" className="mb-4" />
                        <Skeleton height={32} width="80%" className="mb-2" />
                        <Skeleton height={20} width="60%" />
                    </div>

                    {/* List Skeletons */}
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <Skeleton key={i} height={60} className="w-full" />
                        ))}
                    </div>

                    {/* Button Skeleton */}
                    <div className="flex justify-end mt-8">
                        <Skeleton height={48} width={120} />
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen py-10 px-4">
            <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
                <PoolDetail pool={pool} />
                <VoteForm
                    register={register}
                    handleSubmit={handleSubmit}
                    onSubmit={handleFormSubmit}
                    errors={errors}
                    isValid={isValid}
                    isSubmitting={isSubmitting}
                    pool={pool}
                />
            </div>

            <ConfirmModal
                isOpen={isConfirmOpen}
                onClose={() => !isSending && setIsConfirmOpen(false)}
                onConfirm={handleConfirmVote}
                title="Confirm Vote"
                message="Are you sure you want to cast this vote? This action cannot be undone."
                isLoading={isSending}
            />

            <SuccessModal
                isOpen={showSuccess}
                onClose={() => setShowSuccess(false)}
                onViewResults={handleViewResults}
                message="Vote submitted successfully!"
            />

            <Message
                message="Vote submitted successfully!"
                isVisible={false} // Disable old message for now
                onClose={() => setShowSuccess(false)}
            />
        </div>
    )
}

export default VoteSection