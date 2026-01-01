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
import Timer from "../../components/Timer";
import AlertModal from "../../components/AlertModal";

type PoolProps = {
    pollId: string;
    question: string;
    options: IOption[];
    dateClosed: string;
}

const VoteSection = ({ pollId }: any) => {
    const { register, handleSubmit, reset, formState: { errors, isValid, isSubmitting } } = useForm({ mode: 'onChange' })
    const { poolInfo, errorInfo } = useGetPool();
    const [poll, setPoll] = useState<PoolProps>({} as PoolProps)
    const { saveVote, error } = useVoteCreate();
    const navigate = useNavigate();

    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [pendingVote, setPendingVote] = useState<any>(null);
    const [showSuccess, setShowSuccess] = useState(false);

    const [isSending, setIsSending] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        console.log(pollId)
        if (pollId) {
            handleGetPool(pollId)
        }
    }, [pollId])


    const handleGetPool = async (id: string) => {
        setIsLoading(true);
        try {
            const resp = await poolInfo(id)
            console.log(resp)
            if (resp) {
                setPoll(resp)
            }
        } finally {
            setIsLoading(false);
        }
    }

    const [errorMessage, setErrorMessage] = useState("");
    const [isErrorVisible, setIsErrorVisible] = useState(false);
    const [isAlertOpen, setIsAlertOpen] = useState(false);

    useEffect(() => {
        if (errorInfo) {
            setErrorMessage(errorInfo.message);
            setIsErrorVisible(true);
        }
    }, [errorInfo]);

    useEffect(() => {
        if (error) {
            setErrorMessage(error.message);
            setIsErrorVisible(true);
        }
    }, [error]);

    const handleFormSubmit = (data: any) => {
        const now = new Date().getTime();
        const dateString = poll.dateClosed.endsWith("Z") ? poll.dateClosed : `${poll.dateClosed}Z`;
        const end = new Date(dateString).getTime();
        console.log("dateClosed" + new Date(dateString))
        console.log("hoy" + new Date())
        if (now > end) {
            setIsAlertOpen(true);
            return;
        }

        setPendingVote({
            poll_id: pollId,
            option_id: data.selectedOption
        });
        setIsConfirmOpen(true);
    }

    const handleConfirmVote = async () => {
        if (pendingVote) {
            setIsSending(true);
            try {
                const result = await saveVote(pendingVote);
                if (result) {
                    setIsConfirmOpen(false);
                    setPendingVote(null);
                    reset();
                    setShowSuccess(true);
                }
            } catch (error) {
                console.error(error);
                // Error is handled by the hook's error state which triggers the useEffect
            } finally {
                setIsSending(false);
            }
        }
    }

    const handleViewResults = () => {
        navigate(`/result/${pollId}`)
    }

    if (isLoading) {
        return (
            <div className="min-h-screen py-10 px-4">
                {/* Timer Skeleton */}
                <div className="mb-6 max-w-3xl mx-auto">
                    <Skeleton height={80} width="100%" className="rounded-xl" />
                </div>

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
            <Timer pool={poll} />
            <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
                <PoolDetail pool={poll} />
                <VoteForm
                    register={register}
                    handleSubmit={handleSubmit}
                    onSubmit={handleFormSubmit}
                    errors={errors}
                    isValid={isValid}
                    isSubmitting={isSubmitting}
                    pool={poll}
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

            <AlertModal
                isOpen={isAlertOpen}
                onClose={() => setIsAlertOpen(false)}
                title="Voting Ended"
                message="The voting time limit has expired"
            />

            <Message
                message={errorMessage}
                isVisible={isErrorVisible}
                onClose={() => setIsErrorVisible(false)}
                isError={true}
            />
        </div>
    )
}

export default VoteSection