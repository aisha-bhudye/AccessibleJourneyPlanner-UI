import { useSelector } from "react-redux";
import { compareSearchParams } from "../state/compareFormSlice";
import { useGetCompareShortestPathQuery } from "../queries/apiSlice";
import { AllStopsResult, SummaryResult } from "./Commons";

const CompareShortestPaths = ({ columnId }) => {
  const storedSearchParams = useSelector(compareSearchParams(columnId));

  // Only run the query when we actually have stations to post.
  const shouldSkip =
    !storedSearchParams || Object.keys(storedSearchParams).length === 0;

  const {
    data: shortestPathResult = [],
    isLoading,
    isFetching,
    isError,
    error,
  } = useGetCompareShortestPathQuery(storedSearchParams, {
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


  if (storedSearchParams.resultType === 'summary') { 
    return <SummaryResult shortestPathResult={shortestPathResult} />;
  } else { 
    return <AllStopsResult shortestPathResult={shortestPathResult} />;
  }
};

export default CompareShortestPaths;
