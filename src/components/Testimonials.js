import { useState } from "react";

/*
 HOW TO EDIT:
 Add or change entries in the list below (ask for permission before
 publishing someone's name).

 quote   : what they said
 name    : person's name
 role    : their job title (optional)
 company : company / organisation (optional)
 project : related project (optional, shown as a tag)
*/
const testimonials = [
  {
    quote: "Fantastic engineer with a smart coding skill and ability.",
    name: "Michael Castleman",
    company: "Trackita Pty Ltd",
    project: "Design System",
  },
  {
    quote:
      "I worked closely with Mariam on several front-end tasks where she translated complex designs into clean, accessible React interfaces. She was reliable, collaborative, and always focused on both visual quality and technical performance.",
    name: "Ahmed Y.",
    role: "UI/UX Designer",
    project: "Front-End",
  },
  {
    quote:
      "Mariam played a key role in directing the team and leading daily operations to run smoothly across multiple countries. Her technical skills, clear communication, and reliable leadership significantly improved our workflows and overall efficiency.",
    name: "Mohammed Y.",
    role: "Manager",
    company: "Frystmat MENA Foods AB",
    project: "Operations",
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
              <small>{[t.role, t.company].filter(Boolean).join(" · ")}</small>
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
