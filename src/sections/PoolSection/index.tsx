import { useEffect, useState } from "react";
import PoolForm from "../../components/PoolForm"
import usePoolCreate from "../../hooks/usePoolCreate";
import type { IPool } from "../../models/pool.interface";
import { useForm } from "react-hook-form";
import ShareUrlModal from "../../components/ShareUrlModal";
import Message from "../../components/Message";
import LoadingModal from "../../components/LoadingModal";

const PoolSection = () => {
    const { register, handleSubmit, reset, formState: { errors, isValid, isSubmitting } } = useForm({ mode: "onChange" });
    const [poolUrl, setPoolUrl] = useState<string>("")
    const { savePool, error } = usePoolCreate();

    const [errorMessage, setErrorMessage] = useState("");
    const [isErrorVisible, setIsErrorVisible] = useState(false);

    useEffect(() => {
        if (error) {
            setErrorMessage(error.message);
            setIsErrorVisible(true);
        }
    }, [error]);

    const handleFormSubmit = async (data: IPool) => {

        const resp = await savePool(data);
        if (!resp) return; // Salimos si hubo error
        if (resp.pollId) {
            setPoolUrl(window.location.origin + "/pool/" + resp.pollId)
            reset();
        }
    }
    return (<section id="create-survey" className="py-12 bg-gray-50 flex justify-center">
        <div className="w-full max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="bg-brand-600 px-8 py-6">
                    <h1 className="text-2xl font-display font-semibold text-white">Create New Survey</h1>
                    <p className="text-brand-100 mt-2 text-sm">Fill in the details below to start your poll.</p>
                </div>
                <div className="p-8">
                    <PoolForm
                        register={register}
                        handleSubmit={handleSubmit}
                        onSubmit={handleFormSubmit}
                        errors={errors}
                        isValid={isValid}
                        isSubmitting={isSubmitting}
                    />
                </div>
            </div>

            <ShareUrlModal
                isOpen={!!poolUrl}
                onClose={() => setPoolUrl("")}
                url={poolUrl}
            />

            <Message
                message={errorMessage}
                isVisible={isErrorVisible}
                onClose={() => setIsErrorVisible(false)}
                isError={true}
            />

            <LoadingModal isOpen={isSubmitting} />

        </div>
    </section >
    )
}

export default PoolSection