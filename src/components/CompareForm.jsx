import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { setCompareSearchParams, resetCompareSearchParams } from "../state/compareFormSlice";
import { useGetStationsQuery } from "../queries/apiSlice";
import { WEIGHT_TYPES, RESULT_TYPES } from "../constants";

const CompareForm = ({ columnId }) => {
  
  const dispatch = useDispatch();
  const [fromStationId, setFromStationId] = useState("");
  const [toStationId, setToStationId] = useState("");
  const [weightType, setWeightType] = useState("runtime");
  const [resultType, setResultType] = useState("summary");

  const {
    data: stationOptions = [],
    isLoading,
    isFetching,
    isError,
    error,
  } = useGetStationsQuery();

  useEffect(() => {
    dispatch(resetCompareSearchParams({ columnId }));
  }, [dispatch, columnId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setCompareSearchParams({ columnId, fromStationId, toStationId, weightType, resultType }));
  };

  const disableSubmit = !fromStationId || !toStationId || isLoading || isFetching;

  return (
    <div className="w-full mb-8">
      {(isLoading || isFetching) && (
        <div className="mb-3 text-sm text-slate-500">Loading stations…</div>
      )}
      {isError && (
        <div className="mb-3 text-sm text-red-600">
          Failed to load stations: {String(error?.status ?? error)}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
          <span>From Station:</span>
          <select
            value={fromStationId}
            onChange={(e) => setFromStationId(e.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            disabled={isLoading || isFetching || isError}
          >
            <option value="">Select station</option>
            {stationOptions.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
          <span>To Station:</span>
          <select
            value={toStationId}
            onChange={(e) => setToStationId(e.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            disabled={isLoading || isFetching || isError}
          >
            <option value="">Select station</option>
            {stationOptions.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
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
          className="inline-flex w-full items-center justify-center rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 active:bg-indigo-700 disabled:opacity-60"
        >
          Find Path
        </button>
      </form>
    </div>
  );
};

export default CompareForm;