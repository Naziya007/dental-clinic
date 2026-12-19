
import { phone, phoneLink, address } from "./../../clinic";
import Booking from "../../Booking";
import Slider from "../../Slider";
export const metadata = {
  title: "Your first visit to Halo Dental, step by step - Halo Dental",
};
export default function Page() {
  return (
    <main className="main-wrapper">
      <section className="section_page-header is-article">
        <div className="hero_bg-grid"></div>
        <div className="px-[5%]">
          <div className="container-medium">
            <div className="article-header">
              <a href="/blog" className="back-link">
                ← All articles
              </a>
              <div className="article_meta is-header">
                <p className="article_category">Guides</p>
                <p className="article-header_meta">November 28, 2026</p>
                <p className="article-header_meta">4 min read</p>
              </div>
              <h1 className="heading-style-h1 is-inverse">
                Your first visit to Halo Dental, step by step
              </h1>
              <p className="text-size-large is-on-dark">
                What happens during a first visit, how long it takes and what to
                bring, so you can arrive calm and leave with a clear plan.
              </p>
              <div className="article-author">
                <p className="article-author_label">Written by</p>
                <p className="article-author_name">Dr. James Walker</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section_article">
        <div className="px-[5%]">
          <div className="container-medium">
            <div className="article-cover_wrap">
              <img
                src="/assets/6b22b8b5cfdd1a88f15f752e_6b22b7a6b30c608860b11236_article-first-visit.webp"
                loading="lazy"
                alt="Your first visit to Halo Dental, step by step"
                className="article-cover_img"
              />
            </div>
            <div className="padding-section-article">
              <div className="article_rich-wrap">
                <div className="rich-text w-richtext">
                  <p>
                    Many people put off the dentist because they do not know
                    what will happen. Here is exactly how a first visit at Halo
                    Dental goes.
                  </p>
                  <h2>Before you arrive</h2>
                  <p>
                    Book online or send us a text. Bring any recent X-rays, your
                    insurance card and a list of medicines you take. Plan for
                    about an hour.
                  </p>
                  <h2>The visit</h2>
                  <ul>
                    <li>
                      A short talk about what bothers you and what you want
                    </li>
                    <li>Intraoral photos and, when needed, a 3D scan</li>
                    <li>A full check of every tooth and your gums</li>
                    <li>A written plan with prices, sorted by priority</li>
                  </ul>
                  <h2>After the visit</h2>
                  <p>
                    You take the plan home and decide in your own time. Nothing
                    starts until you say yes, and the price on the plan does not
                    change.
                  </p>
                  <blockquote>
                    A first consultation with a 3D scan is free.
                  </blockquote>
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
