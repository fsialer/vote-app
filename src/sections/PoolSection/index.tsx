import { useState } from "react";
import PoolForm from "../../components/PoolForm"
import usePoolCreate from "../../hooks/usePoolCreate";
import type { IPool } from "../../models/pool.interface";
import { useForm } from "react-hook-form";
import ShareUrlModal from "../../components/ShareUrlModal";

const PoolSection = () => {
    const { register, handleSubmit, reset, formState: { errors, isValid, isSubmitting } } = useForm({ mode: "onChange" });
    const [poolUrl, setPoolUrl] = useState<string>("")
    const { savePool, error } = usePoolCreate();

    const handleFormSubmit = async (data: IPool) => {

        const resp = await savePool(data);
        if (!resp) return; // Salimos si hubo error
        if (resp.poolId) {
            setPoolUrl(window.location.origin + "/pool/" + resp.poolId)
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

            {error && (<div className="w-full max-w-3xl px-4 sm:px-6 lg:px-8 py-8 bg-white rounded-2xl shadow-xl border border-gray-100">
                <p className="bg-gray-200 w-full px-4 py-6 rounded-xl text-red-500">Ups there was an error. {error.message}</p></div>)}

            <ShareUrlModal
                isOpen={!!poolUrl}
                onClose={() => setPoolUrl("")}
                url={poolUrl}
            />

        </div>
    </section >
    )
}

export default PoolSection