import { cloneElement } from "react";
import { Activity, ActivityCalendar } from "react-activity-calendar";

// GitHub's own greens
const theme = { light: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"] };

/** Each day's GitHub contributions for the past year, or null if unavailable. */
export async function getActivity(): Promise<Activity[] | null> {
  try {
    const response = await fetch(
      "https://github-contributions-api.jogruber.de/v4/dchen327?y=last",
      { signal: AbortSignal.timeout(10_000) }
    );
    if (!response.ok) return null;
    const { contributions } = await response.json();
    return contributions?.length ? contributions : null;
  } catch {
    return null;
  }
}

export default function GitHubActivity({ data }: { data: Activity[] | null }) {
  if (!data) return null;

  return (
    <div className="github-calendar">
      <ActivityCalendar
        data={data}
        theme={theme}
        colorScheme="light"
        labels={{ totalCount: "{{count}} contributions in the last year" }}
        // Browser tooltips: the library's own add a slow component per day
        renderBlock={(block, { count, date }) =>
          cloneElement(
            block,
            undefined,
            <title>
              {`${count} contribution${count === 1 ? "" : "s"} on ${date}`}
            </title>
          )
        }
      />
    </div>
  );
}
