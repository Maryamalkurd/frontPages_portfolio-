import { useState } from "react";

/*
 HOW TO EDIT:
 Replace the placeholder entries below with real feedback from your clients,
 managers or colleagues (ask for their permission first).

 quote   : what they said
 name    : person's name
 role    : their job title
 company : company / organisation (optional)
 project : related project (optional, shown as a tag)
*/
const testimonials = [
  {
    quote:
      "Placeholder: Mariam turned our requirements into a clean, responsive website and delivered it on time. Communication was clear throughout the project.",
    name: "Client Name",
    role: "Project Manager",
    company: "Company Name",
    project: "Landing Page",
  },
  {
    quote:
      "Placeholder: Her attention to detail on the dashboard was impressive. The interface is fast, easy to use and works well on every screen size.",
    name: "Client Name",
    role: "Product Owner",
    company: "Company Name",
    project: "Dashboard",
  },
  {
    quote:
      "Placeholder: A reliable full-stack developer who picks up new tools quickly and writes code that is easy for the rest of the team to maintain.",
    name: "Colleague Name",
    role: "Senior Developer",
    company: "Company Name",
    project: "Full-Stack",
  },
];

const initials = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export const Testimonials = () => {
  const [active, setActive] = useState(0);
  const total = testimonials.length;
  const go = (i) => setActive((i + total) % total);
  const t = testimonials[active];

  return (
    <section className="sx tm" id="testimonials">
      <div className="container">
        <div className="sx-head">
          <span>Testimonials</span>
          <span>Kind words</span>
        </div>

        <figure className="tm-card" key={active}>
          <span className="tm-mark" aria-hidden="true">“</span>
          <blockquote className="tm-quote">{t.quote}</blockquote>

          <figcaption className="tm-author">
            <span className="tm-avatar">{initials(t.name)}</span>
            <span className="tm-who">
              <b>{t.name}</b>
              <small>
                {t.role}
                {t.company ? ` · ${t.company}` : ""}
              </small>
            </span>
            {t.project && <span className="tm-tag">{t.project}</span>}
          </figcaption>
        </figure>

        <div className="tm-controls">
          <div className="tm-dots">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                className={i === active ? "active" : ""}
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => go(i)}
              />
            ))}
          </div>
          <div className="tm-arrows">
            <button type="button" aria-label="Previous testimonial" onClick={() => go(active - 1)}>←</button>
            <button type="button" aria-label="Next testimonial" onClick={() => go(active + 1)}>→</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
