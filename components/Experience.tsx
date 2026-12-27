import Image from "next/image";
import slingshot from "../public/images/slingshot.png";
import scout from "../public/images/scout.png";
import revscale from "../public/images/revscale.svg";
import google from "../public/images/google.png";
import stripe from "../public/images/stripe.png";
import databricks from "../public/images/databricks.png";
import Divider from "./Divider";
import Heading from "./Heading";

const companies = [
  { name: "Slingshot", image: slingshot },
  { name: "Scout", image: scout },
  { name: "RevScale", image: revscale },
  { name: "Google", image: google },
  { name: "Stripe", image: stripe },
  { name: "Databricks", image: databricks },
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
                  src={image}
                  loading="eager"
                  decoding="sync"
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
