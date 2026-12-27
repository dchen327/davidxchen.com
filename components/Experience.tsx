import Image from "next/image";
import Divider from "./Divider";
import Heading from "./Heading";

const companies = [
  { name: "Slingshot", image: "slingshot.png" },
  { name: "Scout", image: "scout.png" },
  { name: "RevScale", image: "revscale.svg" },
  { name: "Google", image: "google.png" },
  { name: "Stripe", image: "stripe.png" },
  { name: "Databricks", image: "databricks.png" },
];

export default function Experience() {
  return (
    <section
      id="Experience"
      className="section has-text-light"
      style={{ backgroundColor: "#25274D" }}
    >
      <Heading text="Industry Experience" isLight={true} />
      <Divider />
      <div
        className="container has-background-white p-5"
        style={{ borderRadius: "20px" }}
      >
        <div className="columns is-mobile is-multiline">
          {companies.map(({ name, image }) => (
            <div className="column is-half-mobile is-one-third-tablet" key={name}>
              <div className="m-3" style={{ position: "relative", height: "110px" }}>
                <Image
                  src={`/images/${image}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 400px"
                  style={{ objectFit: "contain" }}
                  alt={name}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
