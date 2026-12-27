import { GitHubCalendar } from "react-github-calendar";
import "react-github-calendar/tooltips.css";
import Divider from "./Divider";
import Heading from "./Heading";

export default function Skills() {
  return (
    <section id="Skills" className="section has-background-link-light">
      <Heading text="Skills and Technologies" />
      <Divider />
      <div className="columns is-centered my-4">
        <div className="content is-size-5">
          <ul>
            <li>
              <b>Programming Languages:</b> Fluent in Python, TypeScript,
              JavaScript; Familiar with Java, Scala, C, C++, Ruby, Swift, SQL,
              Haskell
            </li>
            <li>
              <b>Technologies:</b> MySQL, React, Next.js, MongoDB, Temporal,
              Firebase, Bazel, Dagger, Flask, Node.js, Pandas, Azure, GCP, AWS
            </li>
          </ul>
        </div>
      </div>
      <p className="content is-size-5 has-text-centered pt-3 my-4">
        <a
          className="button is-dark"
          href="https://github.com/dchen327"
          target="_blank"
          rel="noreferrer"
        >
          <span className="icon">
            <i className="fab fa-github" aria-hidden="true"></i>
          </span>
          <span>GitHub: @dchen327</span>
        </a>
      </p>

      <div className="columns is-centered pt-3 pb-5 my-4">
        <div className="github-calendar">
          <GitHubCalendar
            username="dchen327"
            colorScheme="light"
            tooltips={{
              activity: {
                text: ({ count, date }) =>
                  `${count} contribution${count === 1 ? "" : "s"} on ${date}`,
              },
            }}
          />
        </div>
      </div>
    </section>
  );
}
