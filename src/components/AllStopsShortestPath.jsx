import { useSelector } from 'react-redux';
import { useGetShortestPathQuery } from '../queries/apiSlice';
import { LINE_COLOURS } from '../constants';


const AllStopsShortestPath = () => {

  const storedSelectedStations = useSelector((state) => state.allStopsShortestPath.selectedStations)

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
      {shortestPathStations.map((section) => {
        const lineName = section.means ?? '';
        const lineColour = LINE_COLOURS[lineName] ?? LINE_COLOURS.default

        return (
        <div
          key={section.id ?? section.name}
          className="relative pl-8 sm:pl-32 py-6 group"
          style={{ '--line-color': lineColour }}          
        >
            <div className="h-8 mb-1 sm:mb-0" aria-hidden />
            <div
              className={[
                'flex flex-col sm:flex-row items-start mb-1',
                'group-last:before:hidden', 
                'before:absolute before:left-2 sm:before:left-0',
                'before:h-full before:px-px before:bg-[var(--line-color)]',
                'sm:before:ml-[6.5rem] before:self-start',
                'before:-translate-x-1/2 before:translate-y-3',
                'after:absolute after:left-2 sm:after:left-0',
                'after:w-2 after:h-2 after:bg-white',
                'after:border-4 after:box-content after:border-[var(--line-color)]',
                'after:rounded-full sm:after:ml-[6.5rem]',
                'after:-translate-x-1/2 after:translate-y-1.5',
              ].join(' ')}
            >           
            <div className="text-xl font-bold text-slate-900">
              {section.start}
            </div>                     
            <div
              className="
                sm:absolute left-0
                translate-y-2.5
                flex flex-row gap-1 sm:justify-end
                w-20
                items-center
                mb-3 sm:mb-0
              "
              aria-hidden
            >
              {section.lines?.map((line) => {
                const colour = LINE_COLOURS[line] ?? LINE_COLOURS.default

                return (
                  <span
                    key={line}
                    className="block rounded-sm"
                    style={{
                      width: '0.75rem',   // ~ same as station circle
                      height: '0.5rem',
                      backgroundColor: colour,
                    }}
                  />
                )
              })}
            </div>
          </div>

            <div className="text-[var(--line-color)]">
              {lineName}
            </div>
          </div>
        )
      })}
    </div>
    
  )
}

export default AllStopsShortestPath