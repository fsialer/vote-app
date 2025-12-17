import { useState } from "react";
import getEnvVar from "../utils/GetEnvironment";

const useGetPool = () => {
    const [error, setError] = useState<Error | null>(null)

    const poolInfo = async (id: string) => {
        try {
            const response = await fetch(`${getEnvVar("VITE_API_URL")}${getEnvVar("VITE_API_URL_PATH")}/${id}`, {
                headers: {
                    'Content-type': 'application/json',
                    //"Ocp-Apim-Subscription-Key": `${getEnvVar("VITE_API_KEY")}`
                }
            })
            const info = await response.json()
            //const info = poolMock;
            if (!response.ok) {
                setError(new Error(`Pool not found`))
            } else {
                setError(null)
            }
            return info;
        } catch (error) {
            if (error instanceof Error) {
                setError(error)
            } else {
                setError(new Error("Error unknown"))
            }
        }
    }

    return {
        poolInfo,
        errorInfo: error
    }
}

export default useGetPool;