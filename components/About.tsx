import Image from "next/image";
import david from "../public/images/david.jpg";
import Divider from "./Divider";
import Heading from "./Heading";
import Icon, { IconName } from "./Icon";

const links: { label: string; href: string; color: string; icon: IconName }[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/dchen327/",
    color: "is-info",
    icon: "linkedin",
  },
  {
    label: "GitHub",
    href: "https://github.com/dchen327",
    color: "is-black",
    icon: "github",
  },
  {
    label: "Email",
    href: "mailto:davidc3287@gmail.com",
    color: "is-danger",
    icon: "envelope",
  },
];

export default function About() {
  return (
    <section
      id="About"
      className="section has-text-light"
      style={{ backgroundColor: "#25274D" }}
    >
      <Heading text="About Me" isLight={true} />
      <Divider />
      <div className="container" style={{ width: "80%" }}>
        <div className="columns has-text-centered">
          {/* relative position to make image fill work */}
          <div
            className="column is-4 m-2"
            style={{
              position: "relative",
              minHeight: "200px",
            }}
          >
            <Image
              src={david}
              placeholder="blur"
              loading="eager"
              decoding="sync"
              fill
              sizes="(max-width: 768px) 80vw, 420px"
              style={{ objectFit: "contain" }}
              alt="David Chen"
            />
          </div>
          <div className="column is-8 is-size-5 has-text-left">
            <div className="content pt-3 mt-3">
              <p>
                {
                  "Hi! I'm a computer science and math lover, and love automation and learning about how things work :)"
                }
              </p>
              <p>
                I like building websites with React, and writing fun programs in
                Python—feel free to check out some of my projects below!
              </p>
              <p>
                Or glance through some of the{" "}
                <a
                  href="https://www.goodreads.com/user/show/102476193-david"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#05c880", textDecoration: "underline" }}
                >
                  books
                </a>{" "}
                {"I've read beginning in high school."}
              </p>
              <p>
                {
                  "I'm currently a software engineer at Databricks in SF working on the Database Infrastructure team, and graduated from Harvey Mudd College in 2025."
                }
              </p>
            </div>
            <div className="mb-6">
              {links.map(({ label, href, color, icon }) => (
                <a
                  className={`button mr-5 ${color}`}
                  href={href}
                  aria-label={label}
                  title={label}
                  key={label}
                  {...(href.startsWith("http") && {
                    target: "_blank",
                    rel: "noreferrer",
                  })}
                >
                  <Icon name={icon} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
