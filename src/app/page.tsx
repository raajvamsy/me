import { earlier, featured, numbers, projects, research, roles, skills } from "@/lib/profile";
import { site } from "@/lib/site";

function Name({ name, href }: { name: string; href?: string }) {
  return <h3>{href ? <a href={href}>{name} ↗</a> : name}</h3>;
}

export default function Home() {
  return (
    <div className="page">
      <aside>
        <h1>{site.name}</h1>
        <p className="role">Principal Engineer, WaveMaker</p>
        <p className="pitch">I build React Native platforms and AI agents, and ship my own products.</p>
        <a className="button" href="/resume.pdf">
          Download resume
        </a>
        <ul className="contact">
          <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
          <li><a href={site.github}>GitHub</a></li>
          <li><a href={site.linkedin}>LinkedIn</a></li>
          <li>Hyderabad, India</li>
        </ul>
        <dl className="skills">
          {skills.map(([name, text]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <p className="study">B.E. Computer Science, Sathyabama University, 2018 · CompTIA Security+ (2015)</p>
      </aside>

      <main>
        <ul className="numbers">
          {numbers.map(({ value, label }) => (
            <li key={label}>
              <b>{value}</b>
              <span>{label}</span>
            </li>
          ))}
        </ul>

        <section>
          <h2>Products</h2>
          {featured.map(({ name, status, what, href }) => (
            <article key={name} className="feature">
              <Name name={name} href={href} />
              <small>{status}</small>
              <p>{what}</p>
            </article>
          ))}
          <ul className="grid">
            {projects.map(({ name, status, what, href }) => (
              <li key={name}>
                <small>{status}</small>
                <Name name={name} href={href} />
                <p>{what}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Experience</h2>
          {roles.map(({ title, dates, points }) => (
            <article key={title} className="timeline">
              <time>{dates}</time>
              <div>
                <h3>{title}</h3>
                <ul>
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
          {earlier.map(([title, dates]) => (
            <article key={dates} className="timeline">
              <time>{dates}</time>
              <div>{title}</div>
            </article>
          ))}
        </section>

        <section>
          <h2>Research</h2>
          {research.map(({ name, metric, what }) => (
            <article key={name} className="finding">
              <b>{metric}</b>
              <div>
                <h3>{name}</h3>
                <p>{what}</p>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
