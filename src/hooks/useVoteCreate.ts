import { useState } from "react";
import type { IPool } from "../models/pool.interface";
import getEnvVar from "../utils/GetEnvironment";
import type { IVote } from "../models/vote.interface";



const useVoteCreate = () => {
    const [error, setError] = useState<Error | null>(null)


    const saveVote = async (vote: IVote) => {
        console.log("vote: ", vote)
        try {
            const response = await fetch(`${getEnvVar("VITE_API_URL")}${getEnvVar("VITE_API_URL_PATH_VOTES")}`, {
                headers: {
                    'Content-type': 'application/json',
                    //"Ocp-Apim-Subscription-Key": `${getEnvVar("VITE_API_KEY")}`
                },
                method: 'POST',
                body: JSON.stringify(vote)
            });
            const voteSaved = await response.json()
            console.log(response)
            console.log(voteSaved)
            if (!response.ok) {
                setError(new Error(`Ups there an error. ${voteSaved.message}`))
            } else {
                setError(null)
            }

            return voteSaved;
        } catch (error) {
            if (error instanceof Error) {
                setError(error);
            } else {
                setError(new Error("Error unknown"));
            }
        }
    }

    return {
        saveVote,
        error
    };
}

export default useVoteCreate;