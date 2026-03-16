import { useState, useEffect } from "react";
import { API_URL } from "../constants";
import { useDispatch } from "react-redux";
import { setSelectedStations, resetSelectedStations} from "../state/shortestPathSlice";
import FetchExecution from "../common/execute-fetch";

const DropDownListBox = () => {

  const dispatch = useDispatch();
  const [fromStationId, setFromStationId] = useState("");
  const [toStationId, setToStationId] = useState("");
  const [stationOptions, setStationOptions] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        dispatch(resetSelectedStations());
        const stationResponse = await FetchExecution.runFetch('GET', API_URL.STATIONS)
        setStationOptions(stationResponse);
      } catch (error) {
        console.error("Error fetching data from APIs:", error);
      }
    })();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Add your form submission logic here
    console.log("Form submitted:", fromStationId, toStationId);
    const userSelectedStations = {
      fromStationId: fromStationId,
      toStationId: toStationId,
    };
    dispatch(setSelectedStations(userSelectedStations))

  };

  return (
    <div className="w-full max-w-xl mx-auto mb-8">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
          <span>Fr Station:</span>
          <select
            name="fromStationId"
            value={fromStationId}
            onChange={(event) => setFromStationId(event.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm
                      focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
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
          >
            <option value="">Station</option>
            {stationOptions.map((station) => (
              <option key={station.id} value={station.id}>
                {station.name}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="inline-flex w-full sm:w-auto items-center justify-center rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm
                    hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 active:bg-indigo-700 disabled:opacity-60"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default DropDownListBox;
