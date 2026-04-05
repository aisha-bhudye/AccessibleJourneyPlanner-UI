import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { setSelectedStations, resetSelectedStations } from "../state/allStopsShortestPathSlice";
import { useGetStationsQuery } from "../queries/apiSlice";
import { RESULT_TYPES, WEIGHT_TYPES } from "../constants";

const AllStopsForm = () => {
  
  const dispatch = useDispatch();
  const [fromStationId, setFromStationId] = useState("");
  const [toStationId, setToStationId] = useState("");
  const [weightType, setWeightType] = useState("runtime");
  const [resultType, setResultType] = useState("allstops");  

  // Fetch stations via RTK Query
  const {
    data: stationOptions = [],
    isLoading,
    isFetching,
    isError,
    error,
  } = useGetStationsQuery();


  // Keep your reset behavior on mount (no longer fetching here)
  useEffect(() => {
    dispatch(resetSelectedStations());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const userSelectedStations = {
      fromStationId,
      toStationId,
      weightType,
      resultType
    };

    dispatch(setSelectedStations(userSelectedStations));
  };

  const disableSubmit = !fromStationId || !toStationId || isLoading || isFetching;

  return (
    <div className="w-full max-w-xl mx-auto mb-8">
      {/* Optional status UI */}
      {isLoading || isFetching ? (
        <div className="mb-3 text-sm text-slate-500">Loading stations…</div>
      ) : null}

      {isError ? (
        <div className="mb-3 text-sm text-red-600">
          Failed to load stations: {String(error?.status ?? error)}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
          <span>Fr Station:</span>
          <select
            name="fromStationId"
            value={fromStationId}
            onChange={(event) => setFromStationId(event.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm
                      focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            disabled={isLoading || isFetching || isError}
          >
            <option value="">Station</option>
            {stationOptions.map((station) => (
              <option key={station.id} value={station.id}>
                {station.name}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
          <span>To Station:</span>
          <select
            name="toStationId"
            value={toStationId}
            onChange={(event) => setToStationId(event.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm
                      focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            disabled={isLoading || isFetching || isError}
          >
            <option value="">Station</option>
            {stationOptions.map((station) => (
              <option key={station.id} value={station.id}>
                {station.name}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
          <span>Weight Type:</span>
          <select
            value={weightType}
            onChange={(e) => setWeightType(e.target.value)}
            className="w-fit rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          >
            {WEIGHT_TYPES.map((w) => (
              <option key={w.value} value={w.value}>{w.label}</option>
            ))}
          </select>
        </label>        

        <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
          <span>Result Type:</span>
          <select
            value={resultType}
            onChange={(e) => setResultType(e.target.value)}
            className="w-fit rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          >
            {RESULT_TYPES.map((w) => (
              <option key={w.value} value={w.value}>{w.label}</option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          disabled={disableSubmit}
          className="inline-flex w-full sm:w-auto items-center justify-center rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm
                    hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 active:bg-indigo-700 disabled:opacity-60"
        >
          Submit
        </button>
      </form>

    </div>
  );
};

export default AllStopsForm;
