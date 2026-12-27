import TypistLoop from "./TypistLoop";

const subtitleWords = [
  "Software Engineering",
  "Mathematics",
  "Web Development",
  "Databases",
  "Artificial Intelligence",
  "Automation",
  "Data Science",
];

export default function Splash() {
  return (
    <section
      id="Home"
      className="hero is-fullheight-with-navbar"
      style={{
        backgroundImage: `url(/images/Tropical-sunset.png)`,
        height: "100vh",
        backgroundSize: "cover",
      }}
    >
      <div className="hero-body">
        <div className="container">
          <h1
            className="title has-text-light mb-2 fade-in"
            style={{ fontSize: "65px" }}
          >
            David Chen
          </h1>
          <p className="title has-text-light ml-1 has-text-weight-light">
            <TypistLoop words={subtitleWords} />
          </p>
        </div>
      </div>
    </section>
  );
}
