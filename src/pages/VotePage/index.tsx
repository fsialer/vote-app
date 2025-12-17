import { useParams } from "react-router";
import VoteSection from "../../sections/VoteSection";
type RouteParams = {
    id?: string; // opcional porque puede no estar
};
const VotePage = () => {
    const { id: poolId } = useParams<RouteParams>(); // <-- obtiene el id si existe
    return (
        <VoteSection poolId={poolId} />
    )
}

export default VotePage;