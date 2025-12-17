import { useState } from "react";
import type { IPool } from "../models/pool.interface";
import getEnvVar from "../utils/GetEnvironment";

const usePoolCreate = () => {
    const [error, setError] = useState<Error | null>(null)


    const savePool = async (pool: IPool) => {
        try {
            const response = await fetch(`${getEnvVar("VITE_API_URL")}${getEnvVar("VITE_API_URL_PATH")}`, {
                headers: {
                    'Content-type': 'application/json',
                    //"Ocp-Apim-Subscription-Key": `${getEnvVar("VITE_API_KEY")}`
                },
                method: 'POST',
                body: JSON.stringify(pool)
            });
            const poolSaved = await response.json()
            console.log(response)
            console.log(poolSaved)
            if (!response.ok) {
                setError(new Error(`Ups there an error. ${poolSaved.message}`))
            } else {
                setError(null)
            }

            return poolSaved;
        } catch (error) {
            if (error instanceof Error) {
                setError(error);
            } else {
                setError(new Error("Error unknown"));
            }
        }
    }

    return {
        savePool,
        error
    };
}

export default usePoolCreate;