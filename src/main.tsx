import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Car,
  Droplets,
  Sparkles,
  ShieldCheck,
  MapPin,
  Clock3,
  Menu,
  X,
  Check,
  MessageCircle,
  Plus,
  Minus,
  ChevronUp,
  Layers,
  Wind,
  Download,
  Mail,
  Phone,
  CheckCircle2,
  SlidersHorizontal,
} from "lucide-react";
import { site } from "./config/site";
import { services, confirmedServices } from "./config/services";
import { packages, vehicleCategories, pricing } from "./config/packages";
import { gallery } from "./config/gallery";
import { enquiryMessage, validateEnquiry, whatsappUrl } from "./lib/enquiry";
import "./style.css";
const base = import.meta.env.BASE_URL;
const asset = (name: string) => `${base}assets/${name}`;
const links = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Our Services", "/services"],
  ["Packages & Pricing", "/packages"],
  ["Gallery", "/gallery"],
  ["Service Areas", "/service-areas"],
  ["Contact Us", "/contact"],
];
function href(path: string) {
  return base + path.replace(/^\//, "");
}
function Link({
  to,
  children,
  className = "",
  ...rest
}: {
  to: string;
  children: React.ReactNode;
  className?: string;
  [key: string]: unknown;
}) {
  return (
    <a href={href(to)} className={className} {...rest}>
      {children}
    </a>
  );
}
function Brand() {
  return (
    <span className="brand">
      <svg viewBox="0 0 62 48" aria-hidden="true">
        <path
          d="M4 20 14 12h28l13 8M2 23h56M12 9 23 3h15l10 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <text
          x="2"
          y="44"
          fill="currentColor"
          fontFamily="Arial,sans-serif"
          fontSize="26"
          fontWeight="900"
          fontStyle="italic"
        >
          MCW
        </text>
      </svg>
      <span>
        MOBILE CAR WASH<small>WE BRING THE SHINE TO YOU</small>
      </span>
    </span>
  );
}
function Button({
  to = "/book",
  children = "Book a wash",
  outline = false,
}: {
  to?: string;
  children?: React.ReactNode;
  outline?: boolean;
}) {
  return (
    <Link to={to} className={`button ${outline ? "outline" : ""}`}>
      {children}
    </Link>
  );
}
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <span />
      {children}
    </p>
  );
}
function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="nav-wrap">
        <Link to="/" aria-label="MCW home">
          <Brand />
        </Link>
        <nav aria-label="Main navigation" className={open ? "open" : ""}>
          {links.map(([label, to]) => (
            <Link
              key={to}
              to={to}
              aria-current={path === to ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
          <Link to="/book?channel=whatsapp" className="mobile-whatsapp">
            WhatsApp enquiry
          </Link>
        </nav>
        <Button />
        <button
          className="menu-toggle icon-button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function Intro({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <Eyebrow>{label}</Eyebrow>
        <h1>{title}</h1>
        {children && <p className="lead">{children}</p>}
      </div>
    </section>
  );
}
function ServiceIcon({ id }: { id: string }) {
  return id === "wash" ? (
    <Droplets />
  ) : id === "interior" ? (
    <Wind />
  ) : id === "shine" ? (
    <Sparkles />
  ) : (
    <Car />
  );
}
function ServiceCards() {
  return (
    <div className="service-grid">
      {confirmedServices.length ? (
        confirmedServices.map((s) => (
          <article className="care-card" key={s.id}>
            <ServiceIcon id={s.icon} />
            <h3>{s.name}</h3>
            <p>{s.description}</p>
            <Link to={`/services#${s.id}`}>View details</Link>
            <Link to={`/book?service=${s.id}`} className="text-link">
              Book now
            </Link>
          </article>
        ))
      ) : (
        <>
          <article className="care-card">
            <Droplets />
            <h3>A fresh exterior</h3>
            <p>
              Tell us about your vehicle and the finish you’re looking for.
              Enquire about suitable care.
            </p>
            <Link to="/book?interest=Exterior%20care">
              Enquire about exterior care
            </Link>
          </article>
          <article className="care-card">
            <Wind />
            <h3>A refreshed interior</h3>
            <p>
              Start a conversation about a cleaner, more comfortable cabin for
              your next drive.
            </p>
            <Link to="/book?interest=Interior%20care">
              Enquire about interior care
            </Link>
          </article>
          <article className="care-card">
            <Sparkles />
            <h3>Attention to the details</h3>
            <p>
              Describe your vehicle’s condition and request a tailored quotation
              for your requirements.
            </p>
            <Link to="/book?interest=Custom%20care">
              Request a custom quote
            </Link>
          </article>
        </>
      )}
    </div>
  );
}
function Steps() {
  const data = [
    ["Choose your care", "Tell us what your vehicle needs."],
    ["Send your enquiry", "Share your vehicle and preferred date."],
    ["Confirm the details", "MCW confirms coverage, scope and availability."],
    ["Enjoy the clean", "Once agreed, leave the car care to MCW."],
  ];
  return (
    <div className="steps">
      {data.map(([title, copy], i) => (
        <div className="step" key={title}>
          <span className="step-icon">
            {i === 0 ? (
              <Car />
            ) : i === 1 ? (
              <MessageCircle />
            ) : i === 2 ? (
              <MapPin />
            ) : (
              <Sparkles />
            )}
          </span>
          <small>STEP {i + 1}</small>
          <h3>{title}</h3>
          <p>{copy}</p>
        </div>
      ))}
    </div>
  );
}
function CTA() {
  return (
    <section className="cta container">
      <div>
        <Eyebrow>MAKE ROOM FOR A CLEANER DRIVE</Eyebrow>
        <h2>
          Your car deserves
          <br />a professional clean.
        </h2>
        <p>
          Let MCW bring vehicle care to your doorstep.
          <br />
          Subject to location and availability.
        </p>
      </div>
      <Button>Enquire about a wash</Button>
    </section>
  );
}
function Comparison() {
  const [value, setValue] = useState(50);
  return (
    <div className="comparison">
      <div className="compare-image">
        <img src={asset("car.jpg")} alt="Illustrative glossy vehicle finish" />
        <div
          className="compare-muted"
          style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
        >
          <img
            src={asset("car.jpg")}
            alt="Simulated muted finish for demonstration"
          />
        </div>
        <span className="compare-label left">SIMULATED BEFORE</span>
        <span className="compare-label right">ILLUSTRATIVE AFTER</span>
        <div className="compare-line" style={{ left: `${value}%` }}>
          <SlidersHorizontal />
        </div>
        <input
          aria-label="Compare simulated before and illustrative after"
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(e) => setValue(+e.target.value)}
        />
      </div>
      <p className="caption">
        Interactive illustration using one stock image with a simulated finish.
        This is not an MCW result. Genuine transformations will be added when
        supplied.
      </p>
    </div>
  );
}
const faqs = [
  [
    "Do you come to my location?",
    "Please share your suburb or service address so MCW can confirm coverage and location requirements before you book.",
  ],
  [
    "How much does a wash cost?",
    "Pricing has not yet been published. Share your vehicle type, condition and care requirements to request a quotation.",
  ],
  [
    "Is my appointment confirmed when I enquire?",
    "No. Requests are subject to service availability, coverage, price and direct confirmation from MCW.",
  ],
  [
    "What do I need to provide?",
    "Discuss parking, access, water and power requirements with MCW before the visit. Setup requirements must be confirmed.",
  ],
];
function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq">
      {faqs.map(([q, a], i) => (
        <div key={q}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            {q}
            {open === i ? <Minus /> : <Plus />}
          </button>
          {open === i && <p>{a}</p>}
        </div>
      ))}
    </div>
  );
}
function Home() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-photo"
          src={asset("hero.jpg")}
          alt="Glossy luxury sports car illustrating premium vehicle care"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="container hero-content">
          <Eyebrow>MOBILE CAR CARE. A HIGHER STANDARD.</Eyebrow>
          <h1>
            Professional car care.
            <br />
            Delivered to
            <br />
            <em>your doorstep.</em>
          </h1>
          <p>
            Enjoy convenient, professional mobile car washing and vehicle
            detailing. Quality car care at your home, office or preferred
            location.
          </p>
          <div className="button-row">
            <Button>Book a car wash</Button>
            <Button to="/services" outline>
              Explore our services
            </Button>
          </div>
          <div className="hero-note">
            <span />
            <p>
              Your location. Your convenience.
              <br />
              <b>Our commitment to clean.</b>
            </p>
          </div>
        </div>
        <div className="hero-bottom">
          <span>MCW MOBILE CAR WASH</span>
          <span>WE BRING THE SHINE TO YOU.</span>
          <small>Illustrative automotive photography</small>
        </div>
      </section>
      <div className="promise-strip">
        <div>
          <MapPin /> At your preferred location
        </div>
        <div>
          <ShieldCheck /> Care in every detail
        </div>
        <div>
          <Clock3 /> More time for your day
        </div>
        <div>
          <Sparkles /> A finish to feel good about
        </div>
      </div>
      <section className="section container welcome">
        <div className="welcome-image">
          <img
            src={asset("wash.jpg")}
            alt="Illustrative professional vehicle washing"
            loading="lazy"
          />
          <div className="image-tag">
            <Droplets />
            <span>
              A LITTLE CARE.
              <br />
              <b>A WHOLE LOT OF SHINE.</b>
            </span>
          </div>
        </div>
        <div>
          <Eyebrow>WELCOME TO MCW MOBILE CAR WASH</Eyebrow>
          <h2>
            Life moves fast.
            <br />
            We make clean
            <br />
            <span className="muted">convenient.</span>
          </h2>
          <p>
            Keeping your vehicle clean should fit your day. Our mobile car care
            approach brings the focus back to you, your vehicle and your time.
          </p>
          <p>
            From home to the office, let’s find a convenient way to keep your
            car clean, fresh and presentable. Send an enquiry to check service
            availability in your area.
          </p>
          <Button to="/about" outline>
            Get to know MCW
          </Button>
        </div>
      </section>
      <section className="section section-carbon">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>CARE THAT GOES THE EXTRA MILE</Eyebrow>
              <h2>
                A better clean.
                <br />
                An easier day.
              </h2>
            </div>
            <div>
              <p>
                Start with what your vehicle needs.
                <br />
                We’ll confirm available services with you.
              </p>
              <Link className="text-link" to="/services">
                Explore vehicle care
              </Link>
            </div>
          </div>
          <ServiceCards />
          <p className="caption">
            Individual services, inclusions and pricing are subject to
            confirmation by MCW.
          </p>
        </div>
      </section>
      <section className="section container why">
        <div>
          <Eyebrow>THE MCW APPROACH</Eyebrow>
          <h2>
            Your time matters.
            <br />
            <span className="muted">So does your car.</span>
          </h2>
          <p>
            Convenience should come with care. Our commitment: a professional
            approach, thoughtful attention and clear communication.
          </p>
          <div className="values">
            {[
              "Mobile convenience",
              "Professional service",
              "Attention to detail",
              "Clear communication",
              "Time-saving solutions",
              "Customer satisfaction",
            ].map((v) => (
              <span key={v}>
                <Check />
                {v}
              </span>
            ))}
          </div>
        </div>
        <img
          src={asset("detail.jpg")}
          alt="Illustrative detail of a premium vehicle"
          loading="lazy"
        />
      </section>
      <section className="section section-carbon">
        <div className="container">
          <Eyebrow>LESS EFFORT. MORE SHINE.</Eyebrow>
          <h2>A cleaner car, in a few simple steps.</h2>
          <Steps />
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <Eyebrow>THE DIFFERENCE IS IN THE DETAILS</Eyebrow>
            <h2>See the potential.</h2>
          </div>
          <Link to="/gallery" className="text-link">
            Explore the gallery
          </Link>
        </div>
        <Comparison />
      </section>
      <section className="fleet-banner">
        <img
          src={asset("fleet.jpg")}
          alt="Illustrative business vehicle imagery"
          loading="lazy"
        />
        <div className="container">
          <Eyebrow>FOR VEHICLES THAT MEAN BUSINESS</Eyebrow>
          <h2>
            A clean fleet.
            <br />A strong impression.
          </h2>
          <p>
            Discuss vehicle numbers, your location and the care your business
            needs. Request a tailored fleet quotation.
          </p>
          <Button to="/fleet">Explore business enquiries</Button>
        </div>
      </section>
      {site.testimonials.length > 0 && (
        <section className="section container">
          <Eyebrow>CLIENT FEEDBACK</Eyebrow>
          <h2>From our customers.</h2>
          {site.testimonials.map((t) => (
            <blockquote key={t.name}>
              <p>{t.quote}</p>
              <cite>
                {t.name} · {t.service}
              </cite>
            </blockquote>
          ))}
        </section>
      )}
      <section className="section container faq-section">
        <div>
          <Eyebrow>A FEW THINGS TO KNOW</Eyebrow>
          <h2>
            Good questions.
            <br />
            Clear answers.
          </h2>
        </div>
        <FAQ />
      </section>
      <CTA />
    </>
  );
}
function About() {
  return (
    <>
      <Intro
        label="THE PEOPLE BEHIND THE SHINE"
        title="Car care with a personal commitment."
      >
        We believe keeping your vehicle clean should be convenient,
        straightforward and handled with care.
      </Intro>
      <section className="section container welcome">
        <img
          className="rounded-image"
          src={asset("wash.jpg")}
          alt="Illustrative vehicle washing"
        />
        <div>
          <Eyebrow>WELCOME TO MCW</Eyebrow>
          <h2>
            Built around your day.
            <br />
            Focused on your vehicle.
          </h2>
          <p>
            At MCW Mobile Car Wash, we make keeping your vehicle clean easier
            and more convenient. Our mobile car care approach helps you maintain
            a clean, fresh and presentable vehicle without travelling to a
            traditional car wash.
          </p>
          <p>
            We value reliable communication and an agreed scope of work. Confirm
            your location, vehicle requirements and availability with MCW before
            service.
          </p>
        </div>
      </section>
      <section className="section section-carbon">
        <div className="container two-column">
          <article>
            <Eyebrow>OUR MISSION</Eyebrow>
            <h2>Make clean convenient.</h2>
            <p>
              To make professional vehicle cleaning convenient and accessible
              through reliable mobile car care services and a commitment to
              quality.
            </p>
          </article>
          <article>
            <Eyebrow>OUR VISION</Eyebrow>
            <h2>Earn your trust.</h2>
            <p>
              To become a trusted mobile car care brand recognised for
              convenience, quality service and customer satisfaction.
            </p>
          </article>
        </div>
      </section>
      <section className="section container">
        <Eyebrow>WHAT GUIDES US</Eyebrow>
        <h2>Care is in our values.</h2>
        <div className="values large">
          {[
            "Professionalism",
            "Reliability",
            "Quality",
            "Convenience",
            "Integrity",
            "Customer satisfaction",
          ].map((v) => (
            <span key={v}>
              <ShieldCheck />
              {v}
            </span>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
function Services() {
  return (
    <>
      <Intro label="OUR SERVICES" title="Care for every part of your drive.">
        Tell us what a better clean looks like for your vehicle. MCW will
        confirm the available service, scope and quotation.
      </Intro>
      <section className="section container">
        <ServiceCards />
        {!confirmedServices.length && (
          <div className="notice">
            <ShieldCheck />
            <p>
              The confirmed service menu is being prepared. The options below
              describe enquiry topics only; they are not advertised MCW
              offerings.
            </p>
          </div>
        )}
        <h2 className="spaced">Explore your care requirements.</h2>
        <div className="service-details">
          {services.map((s) => (
            <article id={s.id} key={s.id}>
              <img
                src={asset(s.image)}
                alt={`Illustrative automotive photograph for ${s.name}`}
                loading="lazy"
              />
              <div>
                <span className="tag">
                  {s.confirmed
                    ? "AVAILABLE SERVICE"
                    : "ENQUIRY TOPIC · AVAILABILITY TO BE CONFIRMED"}
                </span>
                <h2>{s.name}</h2>
                <p>
                  {s.description} {s.benefit}
                </p>
                <p className="label">
                  {s.confirmed
                    ? "Service scope"
                    : "Possible requirements to discuss"}
                </p>
                <ul>
                  {s.details.map((d) => (
                    <li key={d}>
                      <Check />
                      {d}
                    </li>
                  ))}
                </ul>
                <Button to={`/book?interest=${encodeURIComponent(s.name)}`}>
                  Enquire about this care
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
function Packages() {
  return (
    <>
      <Intro
        label="PACKAGES & PRICING"
        title="The right care starts with a conversation."
      >
        Share the details and request a quote suited to your vehicle.
      </Intro>
      <section className="section container">
        <div className="notice">
          <Layers />
          <p>
            These are proposed enquiry options. Availability, inclusions,
            vehicle eligibility, duration and prices must be confirmed by MCW
            before service is agreed.
          </p>
        </div>
        <div className="package-grid">
          {packages.map((p, i) => (
            <article
              className={`package-card ${i === 2 ? "featured" : ""}`}
              key={p.id}
            >
              <span className="label">{p.focus}</span>
              <h2>{p.name}</h2>
              <p>{p.description}</p>
              <div className="price">
                {p.confirmed && p.price !== null
                  ? new Intl.NumberFormat(pricing.locale, {
                      style: "currency",
                      currency: pricing.currency,
                    }).format(p.price)
                  : "Request a quote"}
              </div>
              <span className="caption">
                {p.confirmed
                  ? "Confirmed package"
                  : "Details awaiting confirmation"}
              </span>
              <ul>
                {p.inclusions.map((s) => (
                  <li key={s}>
                    <Check />
                    {s}
                  </li>
                ))}
              </ul>
              {p.vehicles.length > 0 && (
                <p>Vehicles: {p.vehicles.join(", ")}</p>
              )}
              {p.duration && <p>Estimated duration: {p.duration}</p>}
              <Button
                to={p.id === "fleet" ? "/fleet" : `/book?package=${p.id}`}
                outline={i !== 2}
              >
                Enquire about this option
              </Button>
            </article>
          ))}
        </div>
        <div className="special">
          <Sparkles />
          <div>
            <h2>Need something special?</h2>
            <p>
              Share your vehicle type, condition and the areas that need extra
              attention.
            </p>
          </div>
          <Button to="/book?interest=Custom%20quotation">
            Request a custom quote
          </Button>
        </div>
      </section>
    </>
  );
}
function Gallery() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (active === null) return;
    closeRef.current?.focus();
    const prior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight")
        setActive((v) => ((v ?? 0) + 1) % gallery.length);
      if (e.key === "ArrowLeft")
        setActive((v) => ((v ?? 0) - 1 + gallery.length) % gallery.length);
      if (e.key === "Tab") {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = prior;
      window.removeEventListener("keydown", key);
      triggerRef.current?.focus();
    };
  }, [active !== null]);
  const list = gallery.filter((g) => filter === "All" || g.category === filter);
  return (
    <>
      <Intro label="THE GALLERY" title="A closer look at clean.">
        Automotive inspiration, with an eye for the finish.
      </Intro>
      <section className="section container">
        <div className="notice">
          <Car />
          <p>
            All photographs are illustrative stock imagery from Unsplash. They
            are not MCW customer vehicles or completed jobs. Genuine MCW work
            will be added when supplied.
          </p>
        </div>
        <div className="filters" aria-label="Gallery categories">
          {[
            "All",
            "Exterior Cleaning",
            "Interior Cleaning",
            "Full Valet",
            "Vehicle Detailing",
            "Before & After",
            "Fleet Cleaning",
          ].map((f) => (
            <button
              className={f === filter ? "active" : ""}
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={f === filter}
            >
              {f}
            </button>
          ))}
        </div>
        {filter === "Before & After" ? (
          <Comparison />
        ) : list.length ? (
          <div className="gallery-grid">
            {list.map((g) => (
              <button
                key={g.id}
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setActive(gallery.indexOf(g));
                }}
                aria-label={`Open ${g.alt}`}
              >
                <img src={asset(g.src)} alt={g.alt} loading="lazy" />
                <span>
                  {g.category}
                  <small>ILLUSTRATIVE IMAGE</small>
                </span>
                <Plus />
              </button>
            ))}
          </div>
        ) : (
          <div className="empty">
            <Sparkles />
            <h2>Real results, coming when ready.</h2>
            <p>
              Approved photographs for this category have not yet been supplied.
            </p>
          </div>
        )}
      </section>
      {active !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image"
          onClick={() => setActive(null)}
        >
          <button
            ref={closeRef}
            className="icon-button lightbox-close"
            onClick={() => setActive(null)}
            aria-label="Close image"
          >
            <X />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={asset(gallery[active].src)} alt={gallery[active].alt} />
            <figcaption>
              {gallery[active].category} · Illustrative stock photograph
              <br />
              <a href={gallery[active].source} target="_blank" rel="noreferrer">
                Photo source on Unsplash
              </a>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
function Areas() {
  return (
    <>
      <Intro
        label="SERVICE AREAS"
        title="Your location. Our next conversation."
      >
        Home, office or another preferred location. Let’s check whether MCW can
        come to you.
      </Intro>
      <section className="section container two-column">
        <div>
          <Eyebrow>MOBILE CONVENIENCE</Eyebrow>
          <h2>
            A cleaner car.
            <br />
            Where your day happens.
          </h2>
          <p>
            Share your town or suburb and whether the location is residential or
            commercial. MCW must confirm coverage, access requirements and
            availability before a service can be agreed.
          </p>
          {site.serviceAreas.length ? (
            <ul>
              {site.serviceAreas.map((a) => (
                <li key={a}>
                  <MapPin />
                  {a}
                </li>
              ))}
            </ul>
          ) : (
            <div className="notice">
              <MapPin />
              <p>
                The operating area has not yet been published. Please enquire
                about your location; coverage is not guaranteed.
              </p>
            </div>
          )}
          <Button to="/book?interest=Service%20availability">
            Check service availability
          </Button>
        </div>
        <div className="location-art">
          <MapPin size={70} />
          <h3>
            Your location.
            <br />
            Your convenience.
          </h3>
          <p>Residential · Office · Business</p>
          <span>Subject to confirmed coverage</span>
        </div>
      </section>
      <CTA />
    </>
  );
}
const customerFields = [
  ["name", "Full name", "text", true],
  ["phone", "Phone number", "tel", true],
  ["whatsapp", "WhatsApp number", "tel", false],
  ["email", "Email address", "email", false],
] as const;
function EnquiryForm({
  kind = "car wash",
}: {
  kind?: "car wash" | "fleet" | "contact";
}) {
  const params = new URLSearchParams(location.search);
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const started = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const isFleet = kind === "fleet";
  const service = services.find((s) => s.id === params.get("service"));
  const [values, setValues] = useState<Record<string, string>>({
    interest: params.get("interest") || service?.name || "",
    package: packages.find((p) => p.id === params.get("package"))?.name || "",
  });
  function field(
    name: string,
    label: string,
    type = "text",
    required = false,
    options?: string[],
  ) {
    return (
      <label
        key={name}
        className={
          name === "location" || name === "additionalRequirements"
            ? "full-width"
            : ""
        }
      >
        {label}
        {required && <span className="required"> *</span>}
        {options ? (
          <select
            name={name}
            value={values[name] || ""}
            onChange={change}
            required={required}
            aria-invalid={!!errors[name]}
            aria-describedby={errors[name] ? `${name}-error` : undefined}
          >
            <option value="">Select an option</option>
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        ) : type === "textarea" ? (
          <textarea
            maxLength={3000}
            rows={4}
            name={name}
            value={values[name] || ""}
            onChange={change}
            aria-invalid={!!errors[name]}
          />
        ) : (
          <input
            name={name}
            type={type}
            required={required}
            maxLength={type === "date" ? undefined : 200}
            min={
              type === "date"
                ? new Date().toLocaleDateString("en-CA")
                : type === "number"
                  ? 1
                  : undefined
            }
            value={values[name] || ""}
            autoComplete={
              (
                {
                  name: "name",
                  phone: "tel",
                  email: "email",
                  companyName: "organization",
                  location: "street-address",
                } as Record<string, string>
              )[name] || "off"
            }
            onChange={change}
            aria-invalid={!!errors[name]}
            aria-describedby={errors[name] ? `${name}-error` : undefined}
          />
        )}
        {errors[name] && (
          <span className="field-error" id={`${name}-error`}>
            {errors[name]}
          </span>
        )}
      </label>
    );
  }
  function change(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((v) => ({ ...v, [name]: "" }));
    setMessage("");
    setStatus("");
  }
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    setStatus("");
    const required =
      kind === "contact"
        ? ["name", "phone", "additionalRequirements"]
        : isFleet
          ? [
              "name",
              "phone",
              "email",
              "companyName",
              "numberOfVehicles",
              "vehicleTypes",
              "location",
            ]
          : [
              "name",
              "phone",
              "vehicleMake",
              "vehicleModel",
              "vehicleType",
              "interest",
              "location",
            ];
    const issues = validateEnquiry(values, required);
    if (Object.keys(issues).length) {
      setErrors(issues);
      setTimeout(
        () =>
          formRef.current
            ?.querySelector<HTMLElement>('[aria-invalid="true"]')
            ?.focus(),
        0,
      );
      return;
    }
    if (values.website || Date.now() - started.current < 2000) {
      setStatus("Please take a moment and try again.");
      return;
    }
    const draft = enquiryMessage(values, kind);
    setPending(true);
    try {
      if (site.enquiryEndpoint) {
        const endpoint = new URL(site.enquiryEndpoint);
        if (endpoint.protocol !== "https:")
          throw new Error("Secure submission is unavailable.");
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ kind, ...values }),
          signal: AbortSignal.timeout(15000),
        });
        if (!response.ok)
          throw new Error(
            "Your enquiry could not be delivered. Please try again.",
          );
        setStatus(
          "Your enquiry was received by the configured submission service. MCW must still confirm availability, scope and any appointment.",
        );
      } else {
        setMessage(draft);
        setStatus(
          "Your enquiry draft is ready. It has not been sent. Choose a delivery option below, or download it to send when MCW publishes its contact details.",
        );
      }
    } catch (error) {
      setMessage(draft);
      setStatus(
        error instanceof Error
          ? `${error.message} Your draft is available below; no appointment is confirmed.`
          : "Unable to submit. Please try again.",
      );
    } finally {
      setPending(false);
    }
  }
  const wa = whatsappUrl(site.whatsapp, message);
  function download() {
    const blob = new Blob([message], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "MCW-enquiry.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <form ref={formRef} noValidate onSubmit={submit} className="enquiry-form">
      <div className="form-top">
        <span className="label">
          {isFleet
            ? "BUSINESS ENQUIRY"
            : kind === "contact"
              ? "SEND A MESSAGE"
              : "YOUR CAR. YOUR CONVENIENCE."}
        </span>
        <h2>
          {isFleet
            ? "Tell us about your fleet."
            : kind === "contact"
              ? "Let’s talk car care."
              : "Request your clean."}
        </h2>
        <p>
          Fields marked <span className="required">*</span> are required. An
          enquiry is not a confirmed booking.
        </p>
      </div>
      <fieldset>
        <legend>{isFleet ? "Your business" : "Your details"}</legend>
        <div className="form-grid">
          {isFleet && field("companyName", "Company name", "text", true)}
          {customerFields.map(([name, label, type, required]) =>
            field(
              name,
              isFleet && name === "name" ? "Contact person" : label,
              type,
              required || (isFleet && name === "email"),
            ),
          )}
        </div>
      </fieldset>
      {kind !== "contact" && (
        <>
          <fieldset>
            <legend>{isFleet ? "Fleet details" : "Your vehicle"}</legend>
            <div className="form-grid">
              {isFleet ? (
                <>
                  {field(
                    "numberOfVehicles",
                    "Number of vehicles",
                    "number",
                    true,
                  )}
                  {field("vehicleTypes", "Vehicle types", "text", true)}
                  {field("frequency", "Preferred frequency", "text", false, [
                    "One-off enquiry",
                    "Weekly enquiry",
                    "Fortnightly enquiry",
                    "Monthly enquiry",
                    "To be discussed",
                  ])}
                </>
              ) : (
                <>
                  {field("vehicleMake", "Vehicle make", "text", true)}
                  {field("vehicleModel", "Vehicle model", "text", true)}
                  {field(
                    "vehicleType",
                    "Vehicle type",
                    "text",
                    true,
                    vehicleCategories,
                  )}
                  {field("registration", "Vehicle registration (optional)")}
                </>
              )}
            </div>
          </fieldset>
          <fieldset>
            <legend>What works for you?</legend>
            <div className="form-grid">
              {!isFleet && (
                <>
                  {field("interest", "Care requirements", "text", true)}
                  {field(
                    "package",
                    "Package enquiry (optional)",
                    "text",
                    false,
                    packages.map((p) => p.name),
                  )}
                </>
              )}
              {field("preferredDate", "Preferred date", "date")}
              {field("preferredTime", "Preferred time", "time")}
              {field(
                "location",
                "Service location (town or suburb)",
                "text",
                true,
              )}
              {field("locationType", "Location type", "text", false, [
                "Residential",
                "Business",
                "Other",
              ])}
            </div>
          </fieldset>
        </>
      )}
      <div className="form-grid">
        {field(
          "additionalRequirements",
          kind === "contact"
            ? "Your message"
            : "Special instructions, condition notes or other requirements",
          "textarea",
          kind === "contact",
        )}
      </div>
      <label className="honeypot" aria-hidden="true">
        Website
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website || ""}
          onChange={change}
        />
      </label>
      <label className="consent">
        <input
          type="checkbox"
          checked={!!values.consent}
          onChange={(e) => {
            setValues((v) => ({
              ...v,
              consent: e.target.checked ? "yes" : "",
            }));
            setErrors((v) => ({ ...v, consent: "" }));
          }}
          aria-invalid={!!errors.consent}
        />
        <span>
          I agree to the <Link to="/privacy">privacy policy</Link> and the use
          of these details to respond to my enquiry. MCW must confirm
          availability and pricing. *
        </span>
      </label>
      {errors.consent && <p className="field-error">{errors.consent}</p>}
      <button className="button" type="submit" disabled={pending}>
        {pending
          ? "Sending enquiry…"
          : site.enquiryEndpoint
            ? "Send enquiry"
            : "Prepare enquiry"}
      </button>
      <p className="caption">
        {site.enquiryEndpoint
          ? "Delivery through the configured enquiry service."
          : "Online delivery is awaiting MCW’s contact setup. You can prepare and download a request."}
      </p>
      {status && (
        <div className="form-result" role="status">
          <CheckCircle2 />
          <p>{status}</p>
        </div>
      )}
      {message && (
        <div className="draft">
          <h3>Your enquiry draft</h3>
          <pre>{message}</pre>
          <div className="button-row">
            {wa && (
              <a className="button" href={wa} target="_blank" rel="noreferrer">
                <MessageCircle />
                Open in WhatsApp
              </a>
            )}
            {site.email && (
              <a
                className="button outline"
                href={`mailto:${site.email}?subject=${encodeURIComponent("MCW service enquiry")}&body=${encodeURIComponent(message)}`}
              >
                <Mail />
                Open email draft
              </a>
            )}
            <button type="button" className="button outline" onClick={download}>
              <Download />
              Download enquiry
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
function Book({ fleet = false }: { fleet?: boolean }) {
  return (
    <>
      <Intro
        label={fleet ? "CORPORATE & FLEET" : "BOOK A WASH"}
        title={
          fleet
            ? "Professional vehicle care for your business."
            : "Let’s bring the shine to you."
        }
      >
        {fleet
          ? "Tell us about your business vehicles and request a tailored quotation."
          : "Share a little about your vehicle, location and the care you have in mind. All requests are subject to availability."}
      </Intro>
      <section className="section container booking-layout">
        <EnquiryForm kind={fleet ? "fleet" : "car wash"} />
        <aside className="booking-aside">
          <img
            src={asset(fleet ? "fleet.jpg" : "car.jpg")}
            alt="Illustrative premium vehicle"
          />
          <div>
            <Eyebrow>GOOD TO KNOW</Eyebrow>
            <h3>
              {fleet
                ? "Care for your business."
                : "A little detail goes a long way."}
            </h3>
            <ul>
              {(fleet
                ? [
                    "Tell us how many vehicles need care.",
                    "Share vehicle types and your preferred frequency.",
                    "Ask about access and location requirements.",
                    "Recurring arrangements require MCW confirmation.",
                  ]
                : [
                    "Share your town or suburb to check coverage.",
                    "Mention areas needing extra attention.",
                    "Choose a preferred date, subject to confirmation.",
                    "Agree scope and pricing before the visit.",
                  ]
              ).map((v) => (
                <li key={v}>
                  <Check />
                  {v}
                </li>
              ))}
            </ul>
            <p>
              An enquiry does not reserve a date or create a service agreement.
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
function Contact() {
  return (
    <>
      <Intro label="CONTACT MCW" title="Good car care starts here.">
        Questions about your vehicle, preferred location or business care? Start
        a conversation.
      </Intro>
      <section className="section container booking-layout">
        <EnquiryForm kind="contact" />
        <aside className="contact-panel">
          <Eyebrow>LET’S CONNECT</Eyebrow>
          <h2>
            We’re here for
            <br />
            your next clean.
          </h2>
          {site.telephone && (
            <a href={`tel:${site.telephone}`}>
              <Phone />
              {site.telephone}
            </a>
          )}
          {site.email && (
            <a href={`mailto:${site.email}`}>
              <Mail />
              {site.email}
            </a>
          )}
          {site.whatsapp &&
            whatsappUrl(
              site.whatsapp,
              "Hello MCW, I have a service enquiry.",
            ) && (
              <a
                href={whatsappUrl(
                  site.whatsapp,
                  "Hello MCW, I have a service enquiry.",
                )!}
              >
                <MessageCircle />
                WhatsApp MCW
              </a>
            )}
          {!site.telephone && !site.email && !site.whatsapp && (
            <p>
              Verified contact details will be published once supplied by MCW.
              You can prepare and download an enquiry using this form.
            </p>
          )}
          {site.address && <p>{site.address}</p>}
          {site.operatingHours.length > 0 && (
            <div>
              <h3>Operating hours</h3>
              {site.operatingHours.map((h) => (
                <p key={h}>{h}</p>
              ))}
            </div>
          )}
          <div className="contact-divider">
            <MapPin />
            <h3>Coming to your location?</h3>
            <p>Coverage and service availability must be confirmed by MCW.</p>
            <Link to="/service-areas" className="text-link">
              Check service areas
            </Link>
          </div>
        </aside>
      </section>
    </>
  );
}
function Legal({ privacy }: { privacy: boolean }) {
  return (
    <>
      <Intro
        label={privacy ? "PRIVACY POLICY" : "TERMS & CONDITIONS"}
        title={
          privacy ? "Your privacy matters." : "Clear terms. Better service."
        }
      />
      <article className="section container legal">
        {privacy ? (
          <>
            <h2>Information you choose to share</h2>
            <p>
              Forms collect contact details, vehicle information, your preferred
              location and notes. Provide only what is needed to discuss the
              request. Do not include payment details or sensitive information.
            </p>
            <h2>How enquiries work</h2>
            <p>
              When no delivery service is configured, your information stays in
              this page’s browser memory until you download a draft, open an
              email or WhatsApp draft, or leave the page. MCW does not receive
              it automatically. Downloads are stored on your device.
            </p>
            <p>
              If you select WhatsApp or email, the chosen provider processes the
              information under its own privacy policy. When a secure enquiry
              endpoint is configured, submitting transmits details to that
              service so MCW can respond. Do not submit another person’s details
              without permission.
            </p>
            <h2>Cookies and external services</h2>
            <p>
              This website does not set analytics or advertising cookies by
              default. Images and fonts are served with the site. The host may
              retain technical access and security logs. External links take you
              to separate services.
            </p>
            <h2>Access, correction and removal</h2>
            <p>
              Contact MCW using its verified contact details, once published, to
              request access to, correction of or deletion of information you
              have sent. No customer account is created.
            </p>
            {site.privacyContact && (
              <p>Privacy contact: {site.privacyContact}</p>
            )}
            <h2>Business setup</h2>
            <p>
              MCW must confirm its privacy contact, retention period and enquiry
              processors before enabling online delivery. Review this policy
              when those arrangements change.
            </p>
          </>
        ) : (
          <>
            <h2>Enquiries and confirmation</h2>
            <p>
              Preparing or sending an enquiry does not confirm a booking. MCW
              must confirm availability, coverage, scope, pricing and timing
              directly with you.
            </p>
            <h2>Services and quotations</h2>
            <p>
              Unconfirmed topics and proposed packages are labelled accordingly.
              No inclusion or price should be assumed. Vehicle type, condition
              and location may affect a quotation. Agree the details before work
              starts.
            </p>
            <h2>Location and access</h2>
            <p>
              Mobile service depends on coverage and a suitable location.
              Discuss safe access, parking and water or electricity requirements
              with MCW.
            </p>
            <h2>Vehicle condition and changes</h2>
            <p>
              Tell MCW about sensitive surfaces, existing damage and special
              requirements. Ask about rescheduling and cancellation when
              confirming your request. No cancellation fee or recurring contract
              is established by this website.
            </p>
            <h2>Illustrative content</h2>
            <p>
              Stock images do not represent MCW customer vehicles or completed
              work. The comparison uses a simulated finish and is not evidence
              of a service result.
            </p>
          </>
        )}
      </article>
    </>
  );
}
function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <Link to="/">
            <Brand />
          </Link>
          <p>
            Professional car care.
            <br />
            Your location. Your convenience.
          </p>
          <span className="label">WE BRING THE SHINE TO YOU.</span>
        </div>
        <div>
          <h3>Explore MCW</h3>
          {links.slice(1, 5).map(([label, to]) => (
            <Link key={to} to={to}>
              {label}
            </Link>
          ))}
        </div>
        <div>
          <h3>Let’s talk clean</h3>
          <Link to="/book">Book a wash enquiry</Link>
          <Link to="/fleet">Corporate & fleet</Link>
          <Link to="/service-areas">Service availability</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/book?channel=whatsapp">WhatsApp enquiry</Link>
        </div>
        <div>
          <h3>Made for your day.</h3>
          <p>Home. Office. Your preferred location.</p>
          <p className="caption">
            Coverage, services and availability
            <br />
            are subject to MCW confirmation.
          </p>
          {Object.entries(site.social)
            .filter(([, u]) => /^https:\/\//.test(u))
            .map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noreferrer">
                {name}
              </a>
            ))}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} MCW Mobile Car Wash.</span>
        <div>
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/terms">Terms & conditions</Link>
        </div>
      </div>
    </footer>
  );
}
function App() {
  const path = "/" + location.pathname.slice(base.length).replace(/\/$/, "");
  useEffect(() => {
    document.title = `${path === "/" ? "We Bring the Shine to You" : links.find(([, p]) => p === path)?.[0] || ({ "/book": "Book a Wash", "/fleet": "Corporate & Fleet", "/privacy": "Privacy Policy", "/terms": "Terms & Conditions" } as Record<string, string>)[path] || "Page not found"} | MCW Mobile Car Wash`;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("revealed");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.06 },
    );
    document.querySelectorAll(".section").forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [path]);
  let page: React.ReactNode;
  switch (path) {
    case "/":
      page = <Home />;
      break;
    case "/about":
      page = <About />;
      break;
    case "/services":
      page = <Services />;
      break;
    case "/packages":
      page = <Packages />;
      break;
    case "/gallery":
      page = <Gallery />;
      break;
    case "/service-areas":
      page = <Areas />;
      break;
    case "/book":
      page = <Book />;
      break;
    case "/fleet":
      page = <Book fleet />;
      break;
    case "/contact":
      page = <Contact />;
      break;
    case "/privacy":
      page = <Legal privacy />;
      break;
    case "/terms":
      page = <Legal privacy={false} />;
      break;
    default:
      page = (
        <div className="empty not-found">
          <Eyebrow>404 · A WRONG TURN</Eyebrow>
          <h1>
            Let’s get you
            <br />
            back on the road.
          </h1>
          <p>That page could not be found.</p>
          <Button to="/">Return home</Button>
        </div>
      );
  }
  const wa = whatsappUrl(
    site.whatsapp,
    "Hello MCW Mobile Car Wash, I would like to enquire about your services, packages and pricing.",
  );
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header path={path} />
      <main id="main">{page}</main>
      <Footer />
      <a
        className="floating-whatsapp"
        href={wa || href("/book?channel=whatsapp")}
        aria-label={wa ? "Enquire on WhatsApp" : "Prepare a WhatsApp enquiry"}
        {...(wa ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        <MessageCircle />
        <span>Let’s talk clean</span>
      </a>
      <button
        className="back-top icon-button"
        aria-label="Back to top"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "instant"
              : "smooth",
          })
        }
      >
        <ChevronUp />
      </button>
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
