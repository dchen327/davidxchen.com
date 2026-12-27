import Image, { StaticImageData } from "next/image";
import styles from "../styles/Projects.module.scss";

export interface ProjectInfo {
  image: StaticImageData;
  title: string;
  excerpt: string;
  sourceCode?: string;
  demo?: string;
}

export default function Project(props: ProjectInfo) {
  return (
    <article className={styles.card}>
      <div className={styles.image}>
        <Image
          src={props.image}
          placeholder="blur"
          // Drawn together with the text, so saved copies don't blink on refresh
          decoding="sync"
          suppressHydrationWarning // _document.tsx may change "loading"
          fill
          style={{ objectFit: "contain" }}
          sizes="(max-width: 768px) 100vw, 420px"
          alt={props.title}
        />
      </div>
      <div className={styles.body}>
        <h3 className="title is-4 mb-3">{props.title}</h3>
        <p>{props.excerpt}</p>
        {(props.demo || props.sourceCode) && (
          <div className={styles.links}>
            {props.demo && (
              <a
                className="button is-link"
                href={props.demo}
                target="_blank"
                rel="noreferrer"
              >
                Try it
              </a>
            )}
            {props.sourceCode && (
              <a
                className="button is-light"
                href={props.sourceCode}
                target="_blank"
                rel="noreferrer"
              >
                Source
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
