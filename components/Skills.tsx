import { Activity } from "react-activity-calendar";
import Divider from "./Divider";
import GitHubActivity from "./GitHubActivity";
import Heading from "./Heading";
import Icon from "./Icon";

export default function Skills({ activity }: { activity: Activity[] | null }) {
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
          <Icon name="github" />
          <span>GitHub: @dchen327</span>
        </a>
      </p>

      <div className="columns is-centered pt-3 pb-5 my-4">
        <GitHubActivity data={activity} />
      </div>
    </section>
  );
}
