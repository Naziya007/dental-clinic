
import { phone, phoneLink, address } from "./../clinic";
import Booking from "../Booking";
import Slider from "../Slider";
export const metadata = {
  title: "Dental care journal and patient guides - Halo Dental",
};
export default function Page() {
  return (
    <main className="main-wrapper">
      <section className="section_page-header">
        <div className="hero_bg-grid"></div>
        <div className="page-header_halo">
          <div className="hero_ring is-outer is-header"></div>
          <div className="hero_ring is-header"></div>
          <img
            src="/assets/6b22b78a5da824660399ff8c_tooth-hero.svg"
            loading="lazy"
            alt=""
            className="page-header_tooth"
          />
        </div>
        <div className="px-[5%]">
          <div className="mx-auto w-full max-w-[80rem]">
            <div className="page-header_content">
              <div className="eyebrow is-neon">
                <span className="eyebrow_dot"></span>Journal
              </div>
              <h1 className="heading-style-h1 is-inverse">
                Smile <span className="text-style-serif is-hero">guides</span>{" "}
                from our doctors
              </h1>
              <p className="text-size-large is-on-dark">
                Short, honest answers to the questions patients ask us every
                day: first visits, implant trips, aligners, whitening and care
                for the whole family.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section_listing">
        <div className="px-[5%]">
          <div className="mx-auto w-full max-w-[80rem]">
            <div className="padding-section-large">
              <div className="listing_wrap">
                <div className="w-dyn-list">
                  <div role="list" className="article_list w-dyn-items">
                    <div role="listitem" className="article_item w-dyn-item">
                      <a
                        href="/articles/your-first-visit-step-by-step"
                        className="article_card w-inline-block"
                      >
                        <div className="article_cover-wrap">
                          <img
                            src="/assets/6b22b8b5cfdd1a88f15f752e_6b22b7a6b30c608860b11236_article-first-visit.webp"
                            loading="lazy"
                            alt="Your first visit to Halo Dental, step by step"
                            className="article_cover"
                          />
                        </div>
                        <div className="article_body">
                          <div className="article_meta">
                            <p className="article_category">Guides</p>
                            <p className="article_date">November 28, 2026</p>
                            <p className="article_read">4 min read</p>
                          </div>
                          <h2 className="article_title">
                            Your first visit to Halo Dental, step by step
                          </h2>
                          <p className="article_excerpt">
                            What happens during a first visit, how long it takes
                            and what to bring, so you can arrive calm and leave
                            with a clear plan.
                          </p>
                          <div className="article_more">
                            Read article
                            <span className="article_more-arrow">→</span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div role="listitem" className="article_item w-dyn-item">
                      <a
                        href="/articles/implants-out-of-town-trip"
                        className="article_card w-inline-block"
                      >
                        <div className="article_cover-wrap">
                          <img
                            src="/assets/6b22b8b6cfdd1a88f15f7534_6b22b7a7b30c608860b11244_article-implants-abroad.webp"
                            loading="lazy"
                            alt="Implants from out of town: how to plan a trip that works"
                            className="article_cover"
                          />
                        </div>
                        <div className="article_body">
                          <div className="article_meta">
                            <p className="article_category">Dental Tourism</p>
                            <p className="article_date">November 14, 2026</p>
                            <p className="article_read">6 min read</p>
                          </div>
                          <h2 className="article_title">
                            Implants from out of town: how to plan a trip that
                            works
                          </h2>
                          <p className="article_excerpt">
                            How patients from Chicago, Boston and Toronto plan
                            implant treatment in Delhi NCR: timelines, visits,
                            costs and aftercare at home.
                          </p>
                          <div className="article_more">
                            Read article
                            <span className="article_more-arrow">→</span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div role="listitem" className="article_item w-dyn-item">
                      <a
                        href="/articles/clear-aligners-or-braces"
                        className="article_card w-inline-block"
                      >
                        <div className="article_cover-wrap">
                          <img
                            src="/assets/6b22b8b6cfdd1a88f15f753a_6b22b7c07cc5884cf0a41a7f_article-aligners-vs-braces.webp"
                            loading="lazy"
                            alt="Clear aligners or braces: which one is right for you?"
                            className="article_cover"
                          />
                        </div>
                        <div className="article_body">
                          <div className="article_meta">
                            <p className="article_category">Treatments</p>
                            <p className="article_date">October 30, 2026</p>
                            <p className="article_read">5 min read</p>
                          </div>
                          <h2 className="article_title">
                            Clear aligners or braces: which one is right for
                            you?
                          </h2>
                          <p className="article_excerpt">
                            A simple comparison of clear aligners and braces:
                            comfort, time, price and the cases where each one
                            works best.
                          </p>
                          <div className="article_more">
                            Read article
                            <span className="article_more-arrow">→</span>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div role="listitem" className="article_item w-dyn-item">
                      <a
                        href="/articles/five-whitening-myths"
                        className="article_card w-inline-block"
                      >
                        <div className="article_cover-wrap">
                          <img
                            src="/assets/6b22b8b6cfdd1a88f15f7540_6b22b7c095f94e4a3b7a43eb_article-whitening-myths.webp"
                            loading="lazy"
                            alt="Five whitening myths, answered by a dentist"
                            className="article_cover"
                          />
                        </div>
                        <div className="article_body">
                          <div className="article_meta">
                            <p className="article_category">Treatments</p>
                            <p className="article_date">October 12, 2026</p>
                            <p className="article_read">3 min read</p>
                          </div>
                          <h2 className="article_title">
                            Five whitening myths, answered by a dentist
                          </h2>
                          <p className="article_excerpt">
                            Does whitening damage enamel? Do strips work? Dr.
                            Sophia Bennett answers the five questions patients
                            ask most about whiter teeth.
                          </p>
                          <div className="article_more">
                            Read article
                            <span className="article_more-arrow">→</span>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="book" className="section_book">
        <div className="book_panel">
          <div className="book_glow"></div>
          <div className="px-[5%]">
            <div className="mx-auto w-full max-w-[80rem]">
              <div className="book_grid">
                <div>
                  <div className="eyebrow is-neon">
                    <span className="eyebrow_dot"></span>Book your visit
                  </div>
                  <h2 className="heading-style-h2 is-inverse">
                    Schedule your visit{" "}
                    <span className="text-style-serif is-neon">today</span>
                  </h2>
                  <p className="text-size-large is-on-dark is-spaced">
                    Pick a time that suits you. We will confirm by text within
                    15 minutes.
                  </p>
                  <div className="contact-list">
                    <a
                      href={phoneLink}
                      className="contact-item w-inline-block"
                    >
                      <div className="contact-item_icon">
                        <img
                          src="/assets/6b22ecb058c158a739e5c6e3_contact-phone-dark.svg"
                          loading="lazy"
                          alt=""
                          className="icon-20"
                        />
                      </div>
                      <div>
                        <p className="contact-item_title">{phone}</p>
                        <p className="contact-item_text">
                          Call, text or WhatsApp
                        </p>
                      </div>
                    </a>
                    <a href="/contact" className="contact-item w-inline-block">
                      <div className="contact-item_icon">
                        <img
                          src="/assets/6b22ecb0feb6d2d09b967f76_contact-pin-dark.svg"
                          loading="lazy"
                          alt=""
                          className="icon-20"
                        />
                      </div>
                      <div>
                        <p className="contact-item_title">
                          {address}
                        </p>
                        <p className="contact-item_text">
                          Call for directions before your visit
                        </p>
                      </div>
                    </a>
                    <div className="contact-item">
                      <div className="contact-item_icon">
                        <img
                          src="/assets/6b22ecafdb51caa4215c6a5a_contact-clock-dark.svg"
                          loading="lazy"
                          alt=""
                          className="icon-20"
                        />
                      </div>
                      <div>
                        <p className="contact-item_title">
                          Every day 8 am - 8 pm IST
                        </p>
                        <p className="contact-item_text">
                          Emergency visits the same day
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="book-form">
                  <h3 className="book-form_title">Book an appointment</h3>
                  <div className="book-form_form w-form">
                    <Booking />
                    <div className="form_success w-form-done">
                      <div>
                        Thank you! Your visit request is in. A real person from
                        the clinic will call or text you within 15 minutes to
                        confirm the time.
                      </div>
                    </div>
                    <div className="form_error w-form-fail">
                      <div>
                        We could not send your request. Please check your name
                        and phone, or call us at {phone}.
                      </div>
                    </div>
                  </div>
                  <p className="book-form_note">
                    Free cancellation up to 24 hours before your visit
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
