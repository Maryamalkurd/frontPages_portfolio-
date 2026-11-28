// A point is either a plain string or { client, place, items: [...] } (client name is highlighted).
const freelance = {
  role: "Freelance Full-Stack Developer",
  company: "Self-employed · Remote",
  period: "June 2020 – Present",
  points: [
    "Delivered full-stack freelance web applications by translating client designs and business requirements into production-ready features using React.js, Express.js, and PostgreSQL.",
    {
      client: "Jade Rune Publishing",
      place: "United States",
      items: [
        "Designed and deployed a web application using React.js, Express.js, and PostgreSQL for an independent publisher promoting world literature, featuring emerging talent in English and Spanish speaking writers.",
        "Enhanced platform functionality and user experience to support the publication of 10,000+ emerging writers and poets, contributing to a 25% increase in inquiries and growth to 2,000+ monthly transactions.",
      ],
    },
    {
      client: "Aesthetic Essential",
      place: "Republic of Georgia",
      items: [
        "Developed a React.js website for a beauty and cosmetics business to showcase a catalog of 600+ products and the brand, contributing to monthly sales of 10,000+.",
        "Strengthened the company’s online presence by improving SEO, website performance, and accessibility through lazy loading, Lighthouse-driven optimizations, and technical SEO enhancements, contributing to over 180,000 monthly visitors and supporting continued business growth.",
      ],
    },
    {
      client: "Trackita Pty Ltd",
      place: "Australia",
      items: [
        "Contributed to an internal design system used by 20+ engineering teams across both Australian government agencies and large private enterprises.",
        "Built reusable UI components that standardized interfaces, reduced duplicated development effort, and accelerated delivery of consistent digital experiences across projects.",
      ],
    },
  ],
};

const reach = {
  role: "Front-End Developer",
  company: "Reach Online Company · Remote",
  period: "May 2021 – Sep 2021",
  points: [
    "Designed and developed 3+ high-converting landing pages for Google and Meta Ads campaigns by translating Figma and Adobe XD designs into responsive React.js interfaces, generating 12,000+ user clicks during campaign periods while ensuring cross-browser compatibility and WCAG-aligned accessibility.",
    "Developed a scalable business management dashboard in TypeScript with Super Admin and unlimited user accounts, role-based access control, authentication handling 15,000+ requests, and file management supporting 1,000+ uploads.",
    "Integrated three interactive analytical charts to track business production and month-over-month performance, which visualized a 60% increase in business growth and improved operational visibility and management reporting.",
    "Developed an e-commerce front end with product catalogs, shopping carts, and one-step checkout integrated with PayPal and Stripe, supporting a platform generating $50,000+ USD in monthly revenue.",
  ],
};

const frystmat = {
  role: "Software Engineer and Business Coordinator",
  company: "Frystmat MENA Foods AB · Remote",
  period: "Oct 2021 – Apr 2024",
  points: [
    "Reduced reporting and performance tracking time by 50% by developing custom Zoho Books workflows and a CRM function featuring an employee-facing UI to automate report generation, supporting a 10-person team across Turkey, Sweden, and the UAE.",
    "Kept international clients updated on around 30 cargo shipments each month to avoid port charges of $300+ USD per day for each late shipment, by following up with suppliers, sending prompt status updates, and reporting operations to management.",
    "Trained and managed new employees, in person and remotely, by leading onboarding on company systems and workflows.",
  ],
};

const leftColumn = [frystmat, reach];
const rightColumn = [freelance];

const JobCard = ({ job }) => (
  <div className="sx-item">
    <span className="sx-dot" />
    <div className="sx-ecard">
      <span className="sx-per">{job.period}</span>
      <h4>{job.role}</h4>
      <h6>{job.company}</h6>
      <ul>
        {job.points.map((pt, i) =>
          typeof pt === "string" ? (
            <li key={i}>{pt}</li>
          ) : (
            <li key={i}>
              <span className="sx-co">{pt.client}</span>
              {pt.place ? ` | ${pt.place}` : ""}
              <ul>
                {pt.items.map((it, k) => (
                  <li key={k}>{it}</li>
                ))}
              </ul>
            </li>
          )
        )}
      </ul>
    </div>
  </div>
);

export const Experience = () => (
  <section className="sx" id="experience">
    <div className="container">
      <div className="sx-head">
        <span>Experience</span>
        <span>Work and education</span>
      </div>
      <div className="sx-tl">
        <div className="sx-col">
          {leftColumn.map((job) => (
            <JobCard key={job.role} job={job} />
          ))}
        </div>
        <div className="sx-col sx-col-right">
          {rightColumn.map((job) => (
            <JobCard key={job.role} job={job} />
          ))}
          <div className="sx-item">
            <span className="sx-dot" />
            <div className="sx-ecard sx-edu">
              <div className="sx-year">2024</div>
              <div>
                <h4>B.Sc. in Computer Systems Engineering</h4>
                <h6>Al-Azhar University – Gaza</h6>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
