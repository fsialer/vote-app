import { useParams } from "react-router";
import ResultSection from "../../sections/ResultSection"


type RouteParams = {
    id?: string; // opcional porque puede no estar
};

const ResultPage = () => {
    const { id: poolId } = useParams<RouteParams>(); // <-- obtiene e
    return (
        <ResultSection poolId={poolId} />
    )
}

export default ResultPage