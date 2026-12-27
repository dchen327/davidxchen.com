import dynamic from "next/dynamic";
import { cloneElement, useEffect, useRef, useState } from "react";

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((m) => m.GitHubCalendar),
  { ssr: false }
);

/** GitHub contributions, loaded only once the visitor scrolls near them. */
export default function GitHubActivity() {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "800px" }
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="github-calendar" ref={ref}>
      {near && (
        <GitHubCalendar
          username="dchen327"
          colorScheme="light"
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
      )}
    </div>
  );
}
