
import { phone, phoneLink, address } from "./../../clinic";
import Booking from "../../Booking";
import Slider from "../../Slider";
export const metadata = {
  title: "Clear aligners or braces: which one is right for you? - Halo Dental",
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
                <p className="article_category">Treatments</p>
                <p className="article-header_meta">October 30, 2026</p>
                <p className="article-header_meta">5 min read</p>
              </div>
              <h1 className="heading-style-h1 is-inverse">
                Clear aligners or braces: which one is right for you?
              </h1>
              <p className="text-size-large is-on-dark">
                A simple comparison of clear aligners and braces: comfort, time,
                price and the cases where each one works best.
              </p>
              <div className="article-author">
                <p className="article-author_label">Written by</p>
                <p className="article-author_name">Dr. Michael Reed</p>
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
                src="/assets/6b22b8b6cfdd1a88f15f753a_6b22b7c07cc5884cf0a41a7f_article-aligners-vs-braces.webp"
                loading="lazy"
                alt="Clear aligners or braces: which one is right for you?"
                className="article-cover_img"
              />
            </div>
            <div className="padding-section-article">
              <div className="article_rich-wrap">
                <div className="rich-text w-richtext">
                  <p>
                    Both aligners and braces move teeth safely. The right choice
                    depends on your bite, your lifestyle and how much you want
                    to see them.
                  </p>
                  <h2>Clear aligners</h2>
                  <ul>
                    <li>Almost invisible and removable for meals</li>
                    <li>Fewer visits, planned on a 3D model</li>
                    <li>Need 22 hours of wear a day</li>
                  </ul>
                  <h2>Braces</h2>
                  <ul>
                    <li>Work on their own, no daily routine to remember</li>
                    <li>Better for some complex bites</li>
                    <li>Visible, with more care needed when eating</li>
                  </ul>
                  <h2>How we decide</h2>
                  <p>
                    Dr. Reed scans your teeth and shows both plans side by side,
                    with the time and price of each.
                  </p>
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
