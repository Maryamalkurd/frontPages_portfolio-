import { useState, useRef, useEffect, useCallback } from "react";

/*
  Each job has:
  - visible : the short points shown by default
  - more    : extra details shown after "Show more"
              (strings, or groups of { title, items } such as one group per client)
  A visible point is a string or { client, place, text } (client name is highlighted).
*/
const jobs = [
  {
    role: "Freelance Full-Stack Developer",
    company: "Self-employed · Remote",
    period: "June 2020 – Present",
    visible: [
      "Delivered full-stack web applications from client designs and business requirements using React.js, Express.js and PostgreSQL.",
      {
        client: "Jade Rune Publishing",
        place: "United States",
        text: "publishing platform that contributed to a 25% increase in inquiries and 2,000+ monthly transactions.",
      },
      {
        client: "Aesthetic Essential",
        place: "Republic of Georgia",
        text: "React.js catalog of 600+ products, with SEO work contributing to 180,000+ monthly visitors.",
      },
      {
        client: "Trackita Pty Ltd",
        place: "Australia",
        text: "reusable UI components for a design system used by 20+ engineering teams.",
      },
    ],
    more: [
      {
        title: "Jade Rune Publishing",
        items: [
          "Designed and deployed a web application using React.js, Express.js, and PostgreSQL for an independent publisher promoting world literature, featuring emerging talent in English and Spanish speaking writers.",
          "Enhanced platform functionality and user experience to support the publication of 10,000+ emerging writers, contributing to a 25% increase in inquiries and growth to 2,000+ monthly transactions.",
        ],
      },
      {
        title: "Aesthetic Essential",
        items: [
          "Developed a React.js website for a beauty and cosmetics business to showcase a catalog of 600+ products and the brand, contributing to monthly sales of 10,000+.",
          "Strengthened the company’s online presence by improving SEO, website performance, and accessibility through lazy loading, Lighthouse-driven optimizations, and technical SEO enhancements, contributing to over 180,000 monthly visitors and supporting continued business growth.",
        ],
      },
      {
        title: "Trackita Pty Ltd",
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
    visible: [
      "Reduced reporting and performance tracking time by 50% by developing custom Zoho Books workflows and a CRM function featuring an employee-facing UI to automate report generation, supporting a 10-person team across Turkey, Sweden, and the UAE.",
      "Kept international clients updated on ~30 cargo shipments each month to avoid port charges of $300+ USD per day for each late shipment, by following up with suppliers, sending prompt status updates, and reporting operations to management.",
    ],
    more: [
      "Trained and managed new employees, in person and remotely, by leading onboarding on company systems and workflows.",
    ],
  },
  {
    role: "Front-End Developer",
    company: "Reach Online Company · Remote",
    period: "May 2021 – Sep 2021",
    visible: [
      "Designed and developed 3+ high-converting landing pages for Google and Meta Ads campaigns by translating Figma and Adobe XD designs into responsive React.js interfaces, generating 12,000+ user clicks during campaign periods while ensuring cross-browser compatibility and WCAG-aligned accessibility.",
      "Developed a scalable business management dashboard in React and TypeScript with Super Admin and unlimited user accounts, role-based access control, authentication handling 15,000+ requests, and file management supporting 1,000+ uploads.",
    ],
    more: [
      "Integrated three interactive analytical charts to track business production and month-over-month performance, which visualized a 60% increase in business growth and improved operational visibility and management reporting.",
      "Built an e-commerce front end with product catalogs, shopping carts, and one-step checkout integrated with PayPal and Stripe, supporting a platform generating $50,000+ USD in monthly revenue.",
    ],
  },
];

const JobCard = ({ job, isCurrent }) => {
  const [open, setOpen] = useState(false);
  const hasMore = job.more && job.more.length > 0;
  // When the details are grouped by client, they replace the short client lines
  // (so the clients are not shown twice).
  const hasGroups = hasMore && job.more.some((m) => typeof m !== "string");
  const shownPoints =
    open && hasGroups
      ? job.visible.filter((pt) => typeof pt === "string")
      : job.visible;

  return (
    <div className={isCurrent ? "ex-slide cur" : "ex-slide"}>
      <div className="ex-card">
        <span className="ex-per">{job.period}</span>
        <h4>{job.role}</h4>
        <h6>{job.company}</h6>

        <ul>
          {shownPoints.map((pt, i) =>
            typeof pt === "string" ? (
              <li key={i}>{pt}</li>
            ) : (
              <li key={i}>
                <span className="ex-co">{pt.client}</span>
                {pt.place ? ` (${pt.place})` : ""}: {pt.text}
              </li>
            )
          )}
        </ul>

        {hasMore && open && (
          <div className="ex-more">
            {job.more.map((m, i) =>
              typeof m === "string" ? (
                <ul key={i}>
                  <li>{m}</li>
                </ul>
              ) : (
                <div key={i}>
                  <h5>{m.title}</h5>
                  <ul>
                    {m.items.map((it, j) => (
                      <li key={j}>{it}</li>
                    ))}
                  </ul>
                </div>
              )
            )}
          </div>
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

  const pad = (n) => String(n).padStart(2, "0");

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
          <div className="ex-dots-wrap">
            <div className="ex-dots">
              {jobs.map((job, i) => (
                <button
                  key={job.role}
                  type="button"
                  className={i === current ? "on" : ""}
                  aria-label={`Go to ${job.role}`}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
            <span className="ex-cnt">
              {pad(current + 1)} / {pad(jobs.length)}
            </span>
          </div>
          <div className="ex-arrows">
            <button type="button" aria-label="Previous" onClick={() => goTo(current - 1)}>←</button>
            <button type="button" aria-label="Next" onClick={() => goTo(current + 1)}>→</button>
          </div>
        </div>

        <div className="ex-card ex-edu">
          <div className="ex-year">2024</div>
          <div>
            <h4>B.Sc. in Computer Systems Engineering</h4>
            <h6>Al-Azhar University – Gaza</h6>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
