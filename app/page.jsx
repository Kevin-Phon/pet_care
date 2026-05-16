import Carousel from "@/components/Carousel";
import Image from "next/image";

const services = [
  {
    title: "Full Groom",
    copy: "Bath, blow dry, haircut, nail trim, ear cleaning, paw tidy, and finishing spritz.",
    image:
      "https://cdn.pixabay.com/photo/2021/12/26/12/09/grooming-6894992_1280.jpg",
    alt: "Small dog being groomed on a salon table",
  },
  {
    title: "Bath & Brush",
    copy: "Gentle shampoo, coat conditioning, de-shed brushout, and mat prevention for regular upkeep.",
    image:
      "https://cdn.pixabay.com/photo/2021/12/26/12/08/grooming-6894988_1280.jpg",
    alt: "Pet groomer combing a dog coat",
  },
  {
    title: "Walk-In Touchups",
    copy: "Nails, face trims, sanitary trims, paw balm, teeth brushing, and quick coat refreshes.",
    image:
      "https://cdn.pixabay.com/photo/2022/01/09/19/53/nail-clipping-6926857_1280.jpg",
    alt: "Pet receiving nail clipping care",
  },
];

const interiorSlides = [
  {
    title: "Arrival & Prep Area",
    copy: "A bright indoor salon space where pets settle in before baths, brushing, and trim work begin.",
    image:
      "https://images.unsplash.com/photo-1719464454959-9cf304ef4774?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZG9nJTIwZ3Jvb21pbmd8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=80&w=1800",
    alt: "Dog being trimmed in a bright pet grooming salon",
  },
  {
    title: "Grooming Stations",
    copy: "Organized tables, soft lighting, and easy-reach tools help every appointment feel steady and focused.",
    image:
      "https://images.unsplash.com/photo-1528846104175-4fd300ee59da?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZG9nJTIwZ3Jvb21pbmd8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=80&w=1800",
    alt: "Professional groomer brushing a small dog at a grooming station",
  },
  {
    title: "Bath Suite",
    copy: "Low-stress tubs, fluffy towels, and gentle drying space for coat care that does not feel rushed.",
    image:
      "https://images.unsplash.com/photo-1672426637959-49f39230ad7e?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZG9nJTIwYmF0aHxlbnwwfHwwfHx8MA%3D%3D&ixlib=rb-4.1.0&q=80&w=1800",
    alt: "Dog standing beside a bath tub in a pet wash area",
  },
];

const packages = [
  {
    title: "Tidy Pup",
    copy: "Maintenance care for easy coats.",
    price: "From $38",
    features: ["Bath and towel dry", "Brushout and nail trim", "Ear check and paw tidy"],
  },
  {
    title: "Signature Groom",
    copy: "Our most-booked full service.",
    price: "From $72",
    featured: true,
    features: [
      "Custom haircut or breed trim",
      "Hydrating shampoo and conditioner",
      "Nails, ears, paws, and finishing detail",
    ],
  },
  {
    title: "Spa Reset",
    copy: "Extra comfort for high-shed or dry coats.",
    price: "From $92",
    features: ["De-shed treatment", "Skin-soothing mask", "Teeth brushing and paw balm"],
  },
];

const reviews = [
  {
    quote:
      "Mochi usually shakes before grooming, but she came out relaxed, fluffy, and smelling amazing.",
    meta: "Jenna L. with Mochi - Signature Groom",
  },
  {
    quote:
      "They explained the coat plan before starting and gave us simple brushing tips for home.",
    meta: "Marcus T. with Biscuit - Bath & Brush",
  },
  {
    quote:
      "Our senior dog needed patience and breaks. Fresh Paws handled him with real care.",
    meta: "Priya S. with Bruno - Spa Reset",
  },
  {
    quote:
      "The nail trim was quick, calm, and somehow drama-free. That alone makes them our spot.",
    meta: "Daniel R. with Pepper - Walk-In Touchup",
  },
  {
    quote:
      "The cut looked exactly like the reference photo, and the pickup note was genuinely helpful.",
    meta: "Alina C. with Nori - Full Groom",
  },
];

export default function Home() {
  const interiorCarouselSlides = interiorSlides.map((slide) => (
    <article className="interior-slide" key={slide.title}>
      <Image
        src={slide.image}
        alt={slide.alt}
        width={1800}
        height={1013}
        sizes="(max-width: 860px) calc(100vw - 28px), 1180px"
      />
      <div className="interior-caption">
        <h3>{slide.title}</h3>
        <p>{slide.copy}</p>
      </div>
    </article>
  ));

  const reviewCarouselSlides = reviews.map((review) => (
    <article className="review-slide" key={review.meta}>
      <div className="review-card">
        <div className="stars" aria-label="Five star rating">
          &#9733;&#9733;&#9733;&#9733;&#9733;
        </div>
        <blockquote>&quot;{review.quote}&quot;</blockquote>
        <p className="review-meta">{review.meta}</p>
      </div>
    </article>
  ));

  return (
    <>
      <header className="topbar">
        <nav className="shell nav" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="Fresh Paws Grooming Studio home">
            <span className="brand-mark">P</span>
            <span>Fresh Paws Grooming Studio</span>
          </a>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#interior">Inside</a>
            <a href="#pricing">Pricing</a>
            <a href="#care">Our Care</a>
            <a href="#location">Location</a>
            <a href="#reviews">Reviews</a>
            <a className="button" href="#book">
              Book Visit
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-label="Fresh Paws grooming dog bath">
          <div className="shell hero-content">
            <p className="eyebrow">Gentle grooming for dogs and cats</p>
            <h1>Fresh coats, calm visits, happy tails.</h1>
            <p>
              Baths, breed cuts, de-shedding, nail care, and soothing spa treatments
              from a patient team that treats every pet like a regular.
            </p>
            <div className="hero-actions">
              <a className="button" href="#book">
                Schedule a groom
              </a>
              <a className="button secondary" href="tel:+1555019876">
                Call (555) 019-876
              </a>
            </div>
          </div>
        </section>

        <div className="trust-strip">
          <div className="shell trust-grid" aria-label="Store highlights">
            <div className="trust-item">
              <strong>45+</strong>
              <span>Five-star neighborhood reviews</span>
            </div>
            <div className="trust-item">
              <strong>1:1</strong>
              <span>Focused care during each appointment</span>
            </div>
            <div className="trust-item">
              <strong>0</strong>
              <span>Cage drying for anxious pets</span>
            </div>
            <div className="trust-item">
              <strong>7</strong>
              <span>Days a week by appointment</span>
            </div>
          </div>
        </div>

        <section id="services">
          <div className="shell">
            <div className="section-head">
              <h2>Grooming that fits their coat, mood, and routine.</h2>
              <p>
                Choose a full refresh or keep things tidy between bigger visits.
                Every service starts with a coat and skin check.
              </p>
            </div>

            <div className="services">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <Image
                    src={service.image}
                    alt={service.alt}
                    width={640}
                    height={420}
                    sizes="(max-width: 860px) calc(100vw - 28px), 381px"
                  />
                  <div>
                    <h3>{service.title}</h3>
                    <p>{service.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="interior-band" id="interior">
          <div className="shell">
            <div className="section-head">
              <h2>Step inside before your pet does.</h2>
              <p>
                Three calm, clean areas shape the visit: a friendly lobby, focused
                grooming stations, and a soft bath suite.
              </p>
            </div>

            <Carousel
              slides={interiorCarouselSlides}
              interval={5200}
              className="interior-carousel"
              controlsLabel="Store interior carousel controls"
              dotLabel="Store area slides"
              previousLabel="Previous store area"
              nextLabel="Next store area"
            />
          </div>
        </section>

        <section className="price-band" id="pricing">
          <div className="shell">
            <div className="section-head">
              <h2>Clear packages with no surprise add-ons.</h2>
              <p>
                Final pricing depends on coat condition, size, temperament, and
                requested style.
              </p>
            </div>

            <div className="price-grid">
              {packages.map((servicePackage) => (
                <article
                  className={`price-card${servicePackage.featured ? " featured" : ""}`}
                  key={servicePackage.title}
                >
                  <h3>{servicePackage.title}</h3>
                  <p>{servicePackage.copy}</p>
                  <div className="price">{servicePackage.price}</div>
                  <ul>
                    {servicePackage.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="care">
          <div className="shell split">
            <div className="quote">
              <p className="eyebrow">Low-stress salon rhythm</p>
              <h2>We slow down for nervous pets and senior companions.</h2>
              <p>
                Our groomers book fewer pets at once, use quiet dryers, and pause
                when a pet needs a breather. You get a quick coat note after every
                appointment so home care feels easier.
              </p>
            </div>
            <div className="photo-stack">
              <Image
                src="https://cdn.pixabay.com/photo/2021/12/17/19/15/grooming-6877253_1280.jpg"
                alt="Freshly groomed small dog in a pet salon"
                width={720}
                height={920}
                sizes="(max-width: 860px) calc(100vw - 28px), 595px"
              />
              <Image
                src="https://cdn.pixabay.com/photo/2021/12/26/12/08/grooming-6894988_1280.jpg"
                alt="Groomer trimming a dog coat"
                width={520}
                height={640}
                sizes="(max-width: 860px) calc(100vw - 28px), 397px"
              />
            </div>
          </div>
        </section>

        <section className="location-band" id="location">
          <div className="shell location-grid">
            <div className="location-card">
              <p className="eyebrow">Find Fresh Paws</p>
              <h2>Easy to reach near Shaanxi North Road.</h2>
              <p>
                <strong>1620 Shaanxi North Road</strong>
              </p>
              <p>
                Book ahead for full grooms or call when you need a quick touchup
                window.
              </p>
              <a
                className="button"
                href="https://www.google.com/maps/search/?api=1&query=1620%20Shaanxi%20North%20Road"
                target="_blank"
                rel="noreferrer"
              >
                Open in Maps
              </a>
            </div>
            <div className="map-frame" aria-label="Map to Fresh Paws Grooming Studio">
              <iframe
                title="Map showing 1620 Shaanxi North Road"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=1620%20Shaanxi%20North%20Road&output=embed"
              />
            </div>
          </div>
        </section>

        <section className="reviews" id="reviews">
          <div className="shell">
            <div className="section-head">
              <h2>Kind words from clean, cozy pets and their people.</h2>
              <p>
                Realistic notes from the regulars who trust us with nervous pups,
                senior companions, and fancy trims.
              </p>
            </div>

            <Carousel
              slides={reviewCarouselSlides}
              interval={6100}
              className="review-carousel"
              controlsLabel="Customer review carousel controls"
              dotLabel="Review slides"
              previousLabel="Previous review"
              nextLabel="Next review"
            />
          </div>
        </section>

        <section className="booking" id="book">
          <div className="shell booking-grid">
            <div>
              <p className="eyebrow">Book Fresh Paws</p>
              <h2>Tell us who is coming in.</h2>
              <p>
                Send a request and we will confirm the best appointment window,
                groomer, and package for your pet.
              </p>
              <p>
                <strong>Open daily:</strong> 8:00 AM - 6:00 PM
                <br />
                <strong>Visit:</strong> 1620 Shaanxi North Road
              </p>
            </div>

            <form action="#" method="post">
              <label>
                Your name
                <input type="text" name="name" placeholder="Alex Morgan" required />
              </label>
              <label>
                Phone
                <input type="tel" name="phone" placeholder="(555) 123-4567" required />
              </label>
              <label>
                Pet name
                <input type="text" name="pet-name" placeholder="Milo" required />
              </label>
              <label>
                Pet type
                <select name="pet-type" required defaultValue="">
                  <option value="">Select one</option>
                  <option>Dog</option>
                  <option>Cat</option>
                  <option>Other small pet</option>
                </select>
              </label>
              <label className="wide">
                Service
                <select name="service" required defaultValue="">
                  <option value="">Choose a service</option>
                  <option>Tidy Pup</option>
                  <option>Signature Groom</option>
                  <option>Spa Reset</option>
                  <option>Walk-In Touchup</option>
                </select>
              </label>
              <label className="wide">
                Expected arrival time
                <input
                  type="time"
                  name="expected-arrival-time"
                  min="08:00"
                  max="18:00"
                  required
                />
              </label>
              <label className="wide">
                Notes
                <textarea
                  name="notes"
                  placeholder="Coat condition, anxiety triggers, preferred style, or anything we should know."
                />
              </label>
              <div className="wide form-row">
                <button className="button" type="submit">
                  Request appointment
                </button>
                <a className="button secondary" href="mailto:hello@freshpawsgrooming.example">
                  Email us
                </a>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="shell footer-inner">
          <span>Fresh Paws Grooming Studio</span>
          <span>Gentle coats, cleaner paws, calmer visits.</span>
        </div>
      </footer>
    </>
  );
}
