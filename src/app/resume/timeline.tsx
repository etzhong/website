import Image from "next/image";
import styles from "./resume.module.css";

type Organization = {
  name: string;
  note?: string;
  city: string;
  url: string;
  logo: string;
  roles: {
    title: string;
    dates: string;
    gpa?: string;
    detail: string;
    compact?: string;
    link?: string;
  }[];
};

export function Timeline({
  entries,
  education = false,
}: {
  entries: Organization[];
  education?: boolean;
}) {
  return (
    <ol
      role="list"
      className={`${styles.career} ${education ? styles.school : styles.work}`}
    >
      {entries.map(({ name, note, city, url, logo, roles }, index) => (
        <li data-fade key={name} className={styles.milestone}>
          <a
            className={styles.brand}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${name}${note ? " " + note : ""} (opens in a new tab)`}
          >
            <Image
              src={`/logos/${logo}`}
              width={100}
              height={100}
              unoptimized
              alt=""
            />
          </a>
          <span className={styles.conductor} aria-hidden="true">
            <svg width="20" height="32" viewBox="0 0 20 32" fill="none">
              <path
                d={
                  (index === 0 ? "M11.5 16" : "M4.5 0v5l7 7v4") +
                  (index === entries.length - 1 ? "" : "v4l-7 7v5")
                }
              />
              <circle cx="11.5" cy="16" r="4" />
              <circle cx="11.5" cy="16" r="1.65" />
            </svg>
          </span>
          <div className={styles.position}>
            <div className={styles.row}>
              <h3>
                {name}
                {note && (
                  <>
                    {" "}
                    <span className={styles.note}>{note}</span>
                  </>
                )}
              </h3>
              <span className={styles.place}>{city}</span>
            </div>
            {roles.map(({ title, dates, gpa, detail, compact, link }) => (
              <section key={title} data-fade className={styles.role}>
                <div className={styles.row}>
                  <h4>{title}</h4>
                  <span className={styles.period}>
                    {dates}
                    {gpa && (
                      <>
                        <br />
                        GPA {gpa}
                      </>
                    )}
                  </span>
                </div>
                <p className={styles.detail}>
                  {link ? (
                    <a href={link} target="_blank" rel="noopener noreferrer">
                      {detail}
                    </a>
                  ) : compact ? (
                    <>
                      <span className="max-[390px]:hidden">{detail}</span>
                      <span className="min-[390px]:hidden">{compact}</span>
                    </>
                  ) : (
                    detail
                  )}
                </p>
              </section>
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
}
