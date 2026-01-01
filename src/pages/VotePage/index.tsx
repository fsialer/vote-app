import { useParams } from "react-router";
import VoteSection from "../../sections/VoteSection";
type RouteParams = {
    id?: string; // opcional porque puede no estar
};
const VotePage = () => {
    const { id: pollId } = useParams<RouteParams>(); // <-- obtiene el id si existe
    return (
        <VoteSection pollId={pollId} />
    )
}

export default VotePage;