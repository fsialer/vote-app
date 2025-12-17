import type { IOption } from "../../models/option.interface";

const VoteForm = ({ register, handleSubmit, onSubmit, errors, isSubmitting, pool }: any) => {
    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)} className="p-8">
                <div className="space-y-4 mb-8">
                    {pool.options && (pool.options.map((option: IOption, index: number) => {
                        return (
                            <div key={`pool-option-${index}`} className="relative">
                                <input
                                    key={`input-option-${index}`}
                                    type="radio"
                                    id={`option-${index}`}
                                    value={option.optionId}
                                    className="peer sr-only"
                                    {...register("selectedOption", { required: "Choose an option" })}
                                />
                                <label
                                    htmlFor={`option-${index}`}
                                    key={`label-option-${index}`}
                                    className="flex items-center p-4 bg-gray-50 border-2 border-transparent rounded-xl cursor-pointer transition-all duration-200 hover:bg-gray-100 peer-checked:border-indigo-500 peer-checked:bg-indigo-50 peer-checked:shadow-md"
                                >
                                    <div className="flex items-center space-x-3 z-10">
                                        <div className="w-8 h-8 rounded-full bg-white text-indigo-600 flex items-center justify-center font-bold text-sm shadow-sm border border-indigo-100">
                                            {index + 1}
                                        </div>
                                        <span className="text-lg font-medium text-gray-800 peer-checked:text-indigo-900">
                                            {option.text}
                                        </span>
                                    </div>
                                </label>
                            </div>
                        )
                    }))}
                </div>

                {errors.selectedOption && (
                    <div className="mb-4 text-red-500 text-sm bg-red-50 p-3 rounded-lg flex items-center">
                        <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {errors.selectedOption.message as string}
                    </div>
                )}

                <div className="pt-4 border-t border-gray-100">
                    <button
                        disabled={isSubmitting}
                        className="w-full py-4 bg-gray-900 hover:bg-black text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none cursor-pointer"
                        type="submit"
                    >
                        {isSubmitting ? 'Voting...' : 'Send Vote'}
                    </button>
                </div>
            </form>
        </>


    )
}

export default VoteForm;