import { useSelector } from 'react-redux'
import { selectedStations } from '../state/shortestPathSlice'
import { useGetShortestPathQuery } from '../queries/apiSlice'

const ShortestPath = () => {
  const storedSelectedStations = useSelector(selectedStations)

  // Only run the query when we actually have stations to post.
  const shouldSkip =
    !storedSelectedStations ||
    Object.keys(storedSelectedStations).length === 0

  const {
    data: shortestPathStations = [],
    isLoading,
    isFetching,
    isError,
    error,
  } = useGetShortestPathQuery(storedSelectedStations, {
    skip: shouldSkip,
    // Optional: always refetch when args change or component remounts
    refetchOnMountOrArgChange: true,
  })

  if (shouldSkip) {
    return (
      <div className="text-slate-500">
        Select stations to calculate the shortest path.
      </div>
    )
  }

  if (isLoading || isFetching) {
    return <div className="text-slate-500">Calculating shortest path…</div>
  }

  if (isError) {
    return (
      <div className="text-red-600">
        Failed to fetch shortest path: {String(error?.status || error)}
      </div>
    )
  }

  return (
    <div className="-my-6">
      {shortestPathStations.map((station) => (
        <div
          key={station.id ?? station.name}
          className="relative pl-8 sm:pl-32 py-6 group"
        >
          <div className="font-caveat font-medium text-2xl tfl-circle mb-1 sm:mb-0">
            {station.name}
          </div>

          <div className="flex flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-slate-300 sm:before:ml-[6.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-indigo-600 after:border-4 after:box-content after:border-slate-50 after:rounded-full sm:after:ml-[6.5rem] after:-translate-x-1/2 after:translate-y-1.5">
            <time className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center text-xs font-semibold uppercase w-20 h-6 mb-3 sm:mb-0 text-emerald-600 bg-emerald-100 rounded-full">
              {station.id}
            </time>
            <div className="text-xl font-bold text-slate-900">
              Acme was founded in Milan, Italy
            </div>
          </div>

          <div className="text-slate-500">
            Pretium lectus quam id leo. Urna et pharetra pharetra massa massa.
            Adipiscing enim eu neque aliquam vestibulum morbi blandit cursus
            risus.
          </div>
        </div>
      ))}
      <div class="bg-bakerloo text-black p-4 font-sans">
        Bakerloo Line
      </div>
    </div>
    
  )
}

export default ShortestPath