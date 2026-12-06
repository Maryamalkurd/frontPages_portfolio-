import { useState, useRef, useEffect, useCallback } from "react";

/*
  The text below follows the CV word for word.
  Each job has:
  - intro        : optional opening bullet
  - clients      : optional list of { name, place, items } (freelance clients)
  - points       : plain bullets
  - visibleCount : how many points are shown before "Show more"
  Clients show their first bullet by default and all bullets after "Show more".
*/
const jobs = [
  {
    role: "Freelance Full-Stack Developer",
    company: "Self-employed · Remote",
    period: "June 2020 – Present",
    intro:
      "Delivered full-stack freelance web applications by translating client designs and business requirements into production-ready features using React.js, Express.js, and PostgreSQL.",
    clients: [
      {
        name: "Jade Rune Publishing",
        place: "United States",
        items: [
          "Designed and deployed a web application using React.js, Express.js, and PostgreSQL for an independent publisher promoting world literature, showcasing emerging English and Spanish speaking writers.",
          "Enhanced platform functionality and user experience to support the publication of 10,000+ emerging writers, contributing to a 25% increase in inquiries and growth to 2,000+ monthly transactions.",
        ],
      },
      {
        name: "Aesthetic Essential",
        place: "Republic of Georgia",
        items: [
          "Developed a React.js website for a beauty and cosmetics business to showcase a catalog of 600+ products and the brand, contributing to monthly sales of 10,000+.",
          "Strengthened the company’s online presence by improving SEO, website performance, and accessibility through lazy loading, Lighthouse-driven optimizations, and technical SEO enhancements, contributing to over 180,000 monthly visitors and supporting continued business growth.",
        ],
      },
      {
        name: "Trackita Pty Ltd",
        place: "Australia",
        items: [
          "Contributed to an internal design system used by 20+ engineering teams across Australian government agencies and large private enterprises.",
          "Built reusable UI components that standardized interfaces, reduced duplicated development effort, and accelerated delivery of consistent digital experiences across projects.",
        ],
      },
    ],
  },
  {
    role: "Software Engineer and Business Coordinator",
    company: "Frystmat MENA Foods AB · Remote",
    period: "Oct 2021 – Apr 2024",
    points: [
      "Reduced reporting and performance tracking time by 50% by developing custom Zoho Books workflows and a CRM function featuring an employee-facing UI to automate report generation, supporting a 10-person team across Turkey, Sweden, and the UAE.",
      "Kept international clients updated on 30 cargo shipments each month to avoid port charges of $300+ USD per day for each late shipment, by following up with suppliers, sending prompt status updates, and reporting operations to management.",
      "Trained and managed new employees, in person and remotely, by leading onboarding on company systems and workflows.",
    ],
    visibleCount: 2,
  },
  {
    role: "Front-End Developer",
    company: "Reach Online Company · Remote",
    period: "May 2021 – Sep 2021",
    points: [
      "Designed and developed 3+ high-converting landing pages for Google and Meta Ads campaigns by translating Figma and Adobe XD designs into responsive React.js interfaces, generating 12,000+ user clicks during campaign periods while ensuring cross-browser compatibility and WCAG-aligned accessibility.",
      "Developed a scalable business management dashboard in React.js and TypeScript with Super Admin and unlimited user accounts, role-based access control, authentication handling 15,000+ requests, and file management supporting 1,000+ uploads.",
      "Integrated three interactive analytical charts to track business production and month-over-month performance, which visualized a 60% increase in business growth and improved operational visibility and management reporting.",
      "Built an e-commerce front end with product catalogs, shopping carts, and one-step checkout integrated with PayPal and Stripe, supporting a platform generating $50,000+ USD in monthly revenue.",
    ],
    visibleCount: 2,
  },
];

// Set to true to also show the MBA (2026 – 2027) from the CV
const SHOW_MBA = false;

const education = [
  ...(SHOW_MBA
    ? [
        {
          year: "2026 – 2027",
          degree: "Master of Business Administration (MBA)",
          school: "Talal Abu-Ghazaleh University",
        },
      ]
    : []),
  {
    year: "2024",
    degree: "B.Sc. in Computer Systems Engineering",
    school: "Al-Azhar University – Gaza",
  },
];

const JobCard = ({ job, isCurrent }) => {
  const [open, setOpen] = useState(false);
  const points = job.points || [];
  const clients = job.clients || [];
  const visibleCount = job.visibleCount ?? points.length;

  const hiddenPoints = points.length > visibleCount;
  const hiddenClientItems = clients.some((c) => c.items.length > 1);
  const hasMore = hiddenPoints || hiddenClientItems;

  const shownPoints = open ? points : points.slice(0, visibleCount);

  return (
    <div className={isCurrent ? "ex-slide cur" : "ex-slide"}>
      <div className="ex-card">
        <span className="ex-per">{job.period}</span>
        <h4>{job.role}</h4>
        <h6>{job.company}</h6>

        {job.intro && (
          <ul>
            <li>{job.intro}</li>
          </ul>
        )}

        {clients.map((c) => (
          <div key={c.name} className="ex-client">
            <p className="ex-clienthead">
              <span className="ex-co">{c.name}</span> | {c.place}
            </p>
            <ul>
              {(open ? c.items : c.items.slice(0, 1)).map((it, i) => (
                <li key={i}>{it}</li>
              ))}
            </ul>
          </div>
        ))}

        {shownPoints.length > 0 && (
          <ul>
            {shownPoints.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
        )}

        {hasMore && (
          <button
            type="button"
            className="ex-toggle"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "Show less" : "Show more"}
          </button>
        )}
      </div>
    </div>
  );
};

export const Experience = () => {
  const trackRef = useRef(null);
  const [current, setCurrent] = useState(0);

  // Work out which card is in view while the slider scrolls
  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const slides = Array.from(el.children);
    let best = 0;
    let dist = Infinity;
    slides.forEach((s, i) => {
      const d = Math.abs(s.offsetLeft - el.scrollLeft);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) {
      best = slides.length - 1;
    }
    setCurrent(best);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const goTo = (i) => {
    const el = trackRef.current;
    if (!el) return;
    const slides = Array.from(el.children);
    const index = Math.max(0, Math.min(slides.length - 1, i));
    el.scrollTo({ left: slides[index].offsetLeft, behavior: "smooth" });
  };

  return (
    <section className="sx" id="experience">
      <div className="container">
        <div className="sx-head">
          <span>Experience</span>
          <span>Work and education</span>
        </div>

        <div className="ex-track" ref={trackRef} onScroll={update}>
          {jobs.map((job, i) => (
            <JobCard key={job.role} job={job} isCurrent={i === current} />
          ))}
        </div>

        <div className="ex-ctl">
          <div className="ex-dots">
            {jobs.map((job, i) => (
              <button
                key={job.role}
                type="button"
                className={i === current ? "on" : ""}
                aria-label={`Show ${job.role}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <div className="ex-arrows">
            <button type="button" aria-label="Previous" onClick={() => goTo(current - 1)}>←</button>
            <button type="button" aria-label="Next" onClick={() => goTo(current + 1)}>→</button>
          </div>
        </div>

        <div className="ex-edu-list">
          {education.map((e) => (
            <div className="ex-card ex-edu" key={e.degree}>
              <div className="ex-year">{e.year}</div>
              <div>
                <h4>{e.degree}</h4>
                <h6>{e.school}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
