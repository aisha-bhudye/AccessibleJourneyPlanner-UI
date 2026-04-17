import { LINE_COLOURS } from "../constants";

export function SummaryResult({ shortestPathResult, fieldSuffix }) {
  return (
    <div className="-my-6">
      {shortestPathResult.map((section, index) => {
        const lineName = section.means?.toLowerCase() ?? "";
        const lineColour = LINE_COLOURS[lineName] ?? LINE_COLOURS.default;
        const previousLineName = section.previousMeans?.toLowerCase() ?? "";
        const previousLineColour = LINE_COLOURS[previousLineName] ?? LINE_COLOURS.default;
        const odd = index % 2 !== 1;
        const startFieldName = fieldSuffix? 'start' + fieldSuffix : 'start';
        const endFieldName = fieldSuffix? 'end' + fieldSuffix : 'end';

        return (
          <div
            key={section[startFieldName]}
            className="relative pl-8 sm:pl-32 py-6 group"
            style={{
              "--previous-line-colour": previousLineColour,
              "--line-color": lineColour,
            }}
          >
            <div className="h-8 mb-1 sm:mb-0" aria-hidden />
            {!odd && <StationRow section={section} lineColour={lineColour} startFieldName={startFieldName} />}
            {odd && (
              <SegmentRow
                section={section}
                lineColour={lineColour}
                previousLineColour={previousLineColour}
                startFieldName={startFieldName} />
            )}
            <AdditionalInfo section={section} endFieldName={endFieldName} />
            <Stops section={section} />
          </div>
        );
      })}
    </div>
  );
}export function StationRow({ section, lineColour, startFieldName }) {
  return (
    <div
      style={{ "--line-color": lineColour }}
      className={[
        "flex flex-col sm:flex-row items-start mb-1",
        "group-last:before:hidden",
        "before:absolute before:left-2 sm:before:left-0",
        "before:h-full before:px-px before:bg-[var(--line-color)]",
        "sm:before:ml-[6.5rem] before:self-start",
        "before:-translate-x-1/2 before:translate-y-3",
        "after:absolute after:left-2 sm:after:left-0",
        "after:w-2 after:h-2 after:bg-white",
        "after:border-4 after:box-content after:border-[var(--line-color)]",
        "after:rounded-full sm:after:ml-[6.5rem]",
        "after:-translate-x-1/2 after:translate-y-1.5",
      ].join(" ")}
    >
      <div className="text-l font-bold text-slate-900">{section[startFieldName]}</div>
      <LineColourPips lines={section?.displayLines} />
    </div>
  );
}
export function SegmentRow({ section, lineColour, previousLineColour, startFieldName }) {

  return (
    <div
      style={{
        "--line-color": lineColour,
        "--previous-line-colour": previousLineColour,
      }}
      className={[
        "flex flex-col sm:flex-row items-start mb-1",
        "group-last:before:hidden",
        "before:absolute before:left-2 sm:before:left-0",
        "before:h-full before:w-[3px]",
        "before:[background:repeating-linear-gradient(to_bottom,var(--line-color)_0px,var(--line-color)_6px,transparent_6px,transparent_12px)]",
        "sm:before:ml-[6.5rem] before:self-start",
        "before:-translate-x-1/2 before:translate-y-3",
        "after:absolute after:left-2 sm:after:left-0",
        "after:w-2 after:h-2 after:bg-white",
        "after:border-4 after:box-content after:border-[var(--previous-line-colour)]",
        "after:rounded-full sm:after:ml-[6.5rem]",
        "after:-translate-x-1/2 after:translate-y-1.5",
      ].join(" ")}
    >
      <div className="text-l font-bold text-slate-900">{section[startFieldName]}</div>
      <LineColourPips lines={section?.lines} />
    </div>
  );
}
export function AdditionalInfo({ section, endFieldName }) {
  if (section.direction) {
    return (
      <div className="text-[var(--line-color)] translate-y-3">
        {section.direction}
      </div>
    );
  }
  if (section.means && section.end) {
    return (
      <div className="text-[var(--line-color)] translate-y-11 text-l font-extrabold">
        {section.means} to {section[endFieldName]}
      </div>
    );
  }
}
export function Stops({ section }) {
  if (section?.stops) {
    return (
      <div className="mb-1 sm:mb-0 translate-y-2">
        {" "}
        + {section?.stops} stops
      </div>
    );
  }
  return <div className="h-8 mb-1 sm:mb-0" aria-hidden />;
}
export function LineColourPips({ lines }) {
  if (!lines?.length) return null;
  return (
    <div
      className="sm:absolute left-0 translate-y-2.5 flex flex-row gap-1 sm:justify-end w-20 items-center mb-3 sm:mb-0"
      aria-hidden
    >
      {lines.map((line) => {
        const colour = LINE_COLOURS[line] ?? LINE_COLOURS.default;
        return (
          <span
            key={line}
            className="block rounded-sm"
            style={{
              width: "0.75rem",
              height: "0.5rem",
              backgroundColor: colour,
            }} />
        );
      })}
    </div>
  );
}


export function AllStopsResult({ shortestPathResult }) {

  const startFieldName = 'start';
  const endFieldName = 'end';
  return (
    <div className="-my-6">
      {shortestPathResult.map((section) => {
        const lineName = section.means?.toLowerCase() ?? "";
        const lineColour = LINE_COLOURS[lineName] ?? LINE_COLOURS.default;
        const previousLineName = section.previousMeans?.toLowerCase() ?? "";
        const previousLineColour = LINE_COLOURS[previousLineName] ?? LINE_COLOURS.default;

        return (
          <div
            key={section.start}
            className="relative pl-8 sm:pl-32 py-6 group"
            style={{
              "--previous-line-colour": previousLineColour,
              "--line-color": lineColour,
            }}
          >
            <div className="h-8 mb-1 sm:mb-0" aria-hidden />
            {!section.previousMeans && (
              <StationRow section={section} lineColour={lineColour} startFieldName={startFieldName} />
            )}
            {section.previousMeans && (
              <SegmentRow
                section={section}
                lineColour={lineColour}
                previousLineColour={previousLineColour} startFieldName={startFieldName} />
            )}
            <AdditionalInfo section={section} endFieldName={endFieldName} />
            <Stops section={section} />
          </div>
        );
      })}
    </div>
  );
}

