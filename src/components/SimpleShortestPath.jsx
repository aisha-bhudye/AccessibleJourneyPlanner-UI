import { useSelector } from "react-redux";
import { simpleSearchParams } from "../state/simpleFormSlice";
import { useGetSimpleShortestPathQuery } from "../queries/apiSlice";
import { SummaryResult } from "./Commons";

const SimpleShortestPath = ({ columnId }) => {
  const storedSearchParams = useSelector(simpleSearchParams(columnId));

  // Only run the query when we actually have stations to post.
  const shouldSkip =
    !storedSearchParams || Object.keys(storedSearchParams).length === 0;

  const {
    data: shortestPathResult = [],
    isLoading,
    isFetching,
    isError,
    error,
  } = useGetSimpleShortestPathQuery(storedSearchParams, {
    skip: shouldSkip,
    // Optional: always refetch when args change or component remounts
    refetchOnMountOrArgChange: true,
  });

  if (shouldSkip) {
    return (
      <div className="text-slate-500">
        Select stations to calculate the shortest path.
      </div>
    );
  }

  if (isLoading || isFetching) {
    return <div className="text-slate-500">Calculating shortest path…</div>;
  }

  if (isError) {
    return (
      <div className="text-red-600">
        Failed to fetch shortest path: {String(error?.status || error)}
      </div>
    );
  }

  if (storedSearchParams.simpleFormOption){
    let fieldSuffix = '';
    if (storedSearchParams.simpleFormOption === 'regular'){
      fieldSuffix = 'Station';
    }
    return <SummaryResult shortestPathResult={shortestPathResult} fieldSuffix={fieldSuffix} />;
  }else{
    return <SummaryResult shortestPathResult={shortestPathResult} />;
  }

};

export default SimpleShortestPath;
