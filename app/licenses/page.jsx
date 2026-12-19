import Booking from "../Booking";
import Slider from "../Slider";
export const metadata = {
  title: "Licenses for fonts, icons and images - Halo Dental",
};
export default function Page() {
  return (
    <main className="main-wrapper">
      <section className="section_page-header">
        <div className="hero_bg-grid"></div>
        <div className="px-[5%]">
          <div className="mx-auto w-full max-w-[80rem]">
            <div className="page-header_content">
              <div className="eyebrow is-neon">
                <span className="eyebrow_dot"></span>Template info
              </div>
              <h1 className="heading-style-h1 is-inverse">Licenses</h1>
              <p className="text-size-large is-on-dark">
                All graphical assets in this template are licensed for personal
                and commercial use. If you&#x27;d like to use a specific asset,
                please check the license below.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section_doc">
        <div className="px-[5%]">
          <div className="container-medium">
            <div className="padding-section-large">
              <div className="doc_stack">
                <div className="doc-card">
                  <h2 className="doc-card_title">Fonts</h2>
                  <div className="doc-row">
                    <div>
                      <p className="doc-row_name">Plus Jakarta Sans</p>
                      <p className="doc-row_note">
                        Tokotype - SIL Open Font License 1.1
                      </p>
                    </div>
                    <a
                      href="https://fonts.google.com/specimen/Plus+Jakarta+Sans"
                      className="doc-row_link"
                    >
                      View license
                    </a>
                  </div>
                  <div className="doc-row is-last">
                    <div>
                      <p className="doc-row_name">Instrument Serif</p>
                      <p className="doc-row_note">
                        Instrument - SIL Open Font License 1.1
                      </p>
                    </div>
                    <a
                      href="https://fonts.google.com/specimen/Instrument+Serif"
                      className="doc-row_link"
                    >
                      View license
                    </a>
                  </div>
                </div>
                <div className="doc-card">
                  <h2 className="doc-card_title">Illustrations and icons</h2>
                  <div className="doc-row">
                    <div>
                      <p className="doc-row_name">
                        Tooth, implant, aligner, veneer, whitening and shield
                        illustrations
                      </p>
                      <p className="doc-row_note">
                        Original SVG artwork made for Halo Dental by Hexwell
                        Studio
                      </p>
                    </div>
                    <a
                      href="https://webflow.com/templates/license"
                      className="doc-row_link"
                    >
                      Template license
                    </a>
                  </div>
                  <div className="doc-row">
                    <div>
                      <p className="doc-row_name">Line icons and logo mark</p>
                      <p className="doc-row_note">
                        Original SVG icons made for this template
                      </p>
                    </div>
                    <a
                      href="https://webflow.com/templates/license"
                      className="doc-row_link"
                    >
                      Template license
                    </a>
                  </div>
                  <div className="doc-row is-last">
                    <div>
                      <p className="doc-row_name">3D arch scan graphic</p>
                      <p className="doc-row_note">
                        Original SVG artwork made for this template
                      </p>
                    </div>
                    <a
                      href="https://webflow.com/templates/license"
                      className="doc-row_link"
                    >
                      Template license
                    </a>
                  </div>
                </div>
                <div className="doc-card">
                  <h2 className="doc-card_title">Images</h2>
                  <div className="doc-row">
                    <div>
                      <p className="doc-row_name">
                        Doctor portraits and article covers
                      </p>
                      <p className="doc-row_note">
                        Rendered from the template&#x27;s own SVG artwork.
                        Replace with your own photos.
                      </p>
                    </div>
                    <a
                      href="https://webflow.com/templates/license"
                      className="doc-row_link"
                    >
                      Template license
                    </a>
                  </div>
                  <div className="doc-row is-last">
                    <div>
                      <p className="doc-row_name">
                        Before and after smile photos
                      </p>
                      <p className="doc-row_note">
                        Placeholder images for the shade simulation. Replace
                        with your own clinic photos.
                      </p>
                    </div>
                    <a
                      href="https://webflow.com/templates/license"
                      className="doc-row_link"
                    >
                      Template license
                    </a>
                  </div>
                </div>
                <div className="doc-card">
                  <h2 className="doc-card_title">Template</h2>
                  <div className="doc-row is-last">
                    <div>
                      <p className="doc-row_name">
                        Halo Dental Webflow template
                      </p>
                      <p className="doc-row_note">
                        Use is covered by the Webflow Template License
                      </p>
                    </div>
                    <a
                      href="https://webflow.com/templates/license"
                      className="doc-row_link"
                    >
                      Webflow Template License
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
