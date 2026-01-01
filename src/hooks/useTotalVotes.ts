import { useState } from "react";
import { votesMock } from "../mock/votes.mock";

const useTotalVotes = () => {
    const [error, setError] = useState<Error | null>(null)
    const [votesOption, setVotesOption] = useState([])
    const quantityVotes = async () => {
        return votesMock
    }
    return { quantityVotes, error };
}

export default useTotalVotes;