import { useState } from "react";
import type { IPool } from "../../models/pool.interface";

const PoolForm = ({ register, handleSubmit, onSubmit, errors, isValid, isSubmitting }: any) => {
    const [options, setOptions] = useState<string[]>([]);

    const [currentOption, setCurrentOption] = useState<string>("")
    const [optionError, setOptionError] = useState("");

    const addOption = () => {
        if (currentOption == '' || currentOption == null) {
            setOptionError("You must add an option")
            return
        }
        setOptions([...options, currentOption])
        setCurrentOption("")
        setOptionError("")
    }

    const handleLocalSubmit = async (data: IPool) => {
        if (options.length < 2) {
            setOptionError("You must add at least 2 options")
            return
        }
        const finalData = {
            ...data,
            options: options
        }
        setOptions([])
        setCurrentOption("")
        await onSubmit(finalData)
    }

    const handleDeleteOption = (index: any) => {
        options.splice(index, 1)
        setOptions([...options])
    }

    return (
        <form onSubmit={handleSubmit(handleLocalSubmit)} className="space-y-6">
            <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Question</label>
                <input
                    type="text"
                    placeholder="e.g. What should we order for lunch?"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all duration-200 placeholder:text-gray-400"
                    {...register("question", { required: "The question field is required" })}
                />
                {errors.question && <span className="text-sm text-red-500 font-medium">{errors.question.message}</span>}
            </div>

            <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Options</label>
                <div className="flex flex-col sm:flex-row gap-2">
                    <input
                        type="text"
                        value={currentOption}
                        placeholder="e.g. Pizza"
                        className="flex-1 px-4 py-3 rounded-xl border border-gray-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all duration-200 placeholder:text-gray-400"
                        onChange={(e) => {
                            setCurrentOption(e.target.value)
                            setOptionError("")
                        }}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault();
                                addOption();
                            }
                        }}
                    />
                    <button
                        type="button"
                        onClick={addOption}
                        className="px-6 py-3 bg-gray-900 hover:bg-black text-white font-medium rounded-xl transition-colors shrink-0"
                    >
                        Add
                    </button>
                </div>
                {optionError && <p className="text-sm text-red-500 font-medium">{optionError}</p>}
            </div>

            {options.length > 0 && (
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Added Options</h2>
                    <ul className="space-y-2">
                        {options.map((option, index) => (
                            <li key={index} className="flex items-center justify-between bg-white px-4 py-3 rounded-lg border border-gray-100 shadow-sm group hover:border-brand-200 transition-colors">
                                <span className="text-gray-700 font-medium">{option}</span>
                                <button
                                    type="button"
                                    onClick={() => handleDeleteOption(index)}
                                    className="text-gray-400 hover:text-red-500 p-1 rounded-md transition-colors opacity-0 group-hover:opacity-100"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z" />
                                    </svg>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <div className="pt-4">
                <button
                    type="submit"
                    disabled={!isValid || isSubmitting}
                    className="w-full py-4 text-white font-semibold text-lg bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 rounded-xl shadow-lg shadow-brand-500/30 transform active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
                >
                    Create Poll
                </button>
            </div>
        </form>
    )
}

export default PoolForm;