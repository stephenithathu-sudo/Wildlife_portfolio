import { Button } from '../components/Button';
import { EditorialImage } from '../components/EditorialImage';
import { PHOTOGRAPHS, PORTRAIT_ASSET } from '../data/photographs';
import { SITE } from '../data/site';
import './AboutPage.css';

export function AboutPage() {
  const heroFieldPhoto = PHOTOGRAPHS[0]; // Amboseli dawn landscape
  const zebraPhoto = PHOTOGRAPHS[3]; // Samburu Grevy's zebra
  const pelicanPhoto = PHOTOGRAPHS[5]; // Lake Nakuru pelicans
  const wildDogsPhoto = PHOTOGRAPHS[4]; // Laikipia wild dogs
  const leopardPhoto = PHOTOGRAPHS[1]; // Laikipia leopard
  const philosophyPhoto = PHOTOGRAPHS[2]; // Mara lioness

  return (
    <div className="about-page">
      {/* SECTION 1 — INTRODUCTORY HERO */}
      <section className="about-hero container" aria-label="About introduction">
        <div className="about-hero__text">
          <p className="eyebrow">The Person Behind the Lens</p>
          <h1 className="about-hero__title">
            Every photograph begins with a moment, but every moment has a story.
          </h1>
          <p className="lead-copy about-hero__sub">
            Get to know the photographer, guide and observer behind the images.
          </p>
        </div>
        <div className="about-hero__media">
          <EditorialImage
            src={heroFieldPhoto.src}
            alt={heroFieldPhoto.alt}
            aspectRatio={heroFieldPhoto.aspectRatio}
            caption="Early morning observation on the savanna"
            meta={heroFieldPhoto.location}
            priority
          />
        </div>
      </section>

      {/* SECTION 2 — PERSONAL INTRODUCTION */}
      <section className="section-bordered container" aria-labelledby="personal-intro-heading">
        <div className="about-intro">
          <div className="about-intro__portrait">
            <EditorialImage
              src={PORTRAIT_ASSET.src}
              alt={PORTRAIT_ASSET.alt}
              aspectRatio={PORTRAIT_ASSET.aspectRatio}
              caption={SITE.photographerName}
              meta={SITE.location}
            />
          </div>

          <div className="about-intro__copy reading-column">
            <p className="eyebrow">Introduction</p>
            <h2 id="personal-intro-heading">My name is {SITE.photographerName}.</h2>
            <p className="lead-copy">
              I am a Kenyan wildlife photographer and conservancy guide whose work is rooted in
              watching, listening, and spending quiet hours in wild places.
            </p>
            <p>
              For me, photography has never been separate from guiding. I enjoy documenting animals
              within the landscapes they belong to, and sharing what I notice in the field with
              guests, readers, and anyone curious about how East Africa’s ecosystems work.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3 — THE JOURNEY */}
      <section className="section-bordered container" aria-labelledby="journey-heading">
        <div className="about-section-head">
          <p className="eyebrow">The Journey</p>
          <h2 id="journey-heading">A journey shaped by the natural world.</h2>
        </div>

        <div className="about-journey">
          <div className="about-journey__row">
            <div className="about-journey__text reading-column">
              <h3>Where curiosity began</h3>
              <p>
                My interest in wildlife grew gradually through time spent outdoors—learning to
                recognise bird calls, following tracks across dry riverbeds, and noticing how
                seasons reshape the land. [Personal reflection placeholder: early memories and
                places that first sparked an attachment to Kenya’s wild spaces.]
              </p>
              <p>
                In the beginning, I carried a notebook long before I carried a camera. Writing
                down what an animal did—and why it might have done it—trained my eye to pay
                attention to small details rather than rushing from one sighting to the next.
              </p>
            </div>
            <div className="about-journey__media">
              <EditorialImage
                src={zebraPhoto.src}
                alt={zebraPhoto.alt}
                aspectRatio={zebraPhoto.aspectRatio}
                caption="Quiet morning light in the northern rangelands"
                meta={zebraPhoto.location}
              />
            </div>
          </div>

          <div className="about-journey__row about-journey__row--reverse">
            <div className="about-journey__media">
              <EditorialImage
                src={pelicanPhoto.src}
                alt={pelicanPhoto.alt}
                aspectRatio={pelicanPhoto.aspectRatio}
                caption="Dawn flight across the Rift Valley"
                meta={pelicanPhoto.location}
              />
            </div>
            <div className="about-journey__text reading-column">
              <h3>Finding a voice through the camera</h3>
              <p>
                Photography eventually became the clearest way to hold onto fleeting encounters and
                share them honestly. Over time, my focus shifted away from simply making a sharp
                portrait of an animal toward showing mood, weather, and the quiet relationship
                between species and habitat.
              </p>
              <p>
                [Personal milestone placeholder: experiences and mentors in the field that
                deepened my approach to natural history storytelling and visual restraint.]
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — LIFE IN THE FIELD */}
      <section className="section-bordered container" aria-labelledby="field-life-heading">
        <div className="about-section-head">
          <p className="eyebrow">Field Experience</p>
          <h2 id="field-life-heading">Learning from the wild, one day at a time.</h2>
        </div>

        <div className="about-field">
          <div className="about-field__copy reading-column">
            <p className="lead-copy">
              Working as a guide in a conservancy means returning to the same tracks, waterholes,
              and ridgelines week after week. That continuity is the finest teacher a photographer
              can have.
            </p>
            <p>
              Repeated hours in the field reveal patterns you rarely see on a brief visit: how a
              leopard uses riverine fever trees when vervet monkeys grow restless, how wild dogs
              gather before moving off at dawn, or how wind direction dictates the pace of a
              crossing herd.
            </p>
            <p>
              Every observation in the field shapes how I position a vehicle, when I switch off the
              engine, and when I choose to put the camera down altogether.
            </p>
          </div>

          <div className="about-field__gallery">
            <EditorialImage
              src={wildDogsPhoto.src}
              alt={wildDogsPhoto.alt}
              aspectRatio={wildDogsPhoto.aspectRatio}
              caption="Observing pack sentries at first light"
              meta={wildDogsPhoto.location}
            />
            <EditorialImage
              src={leopardPhoto.src}
              alt={leopardPhoto.alt}
              aspectRatio={leopardPhoto.aspectRatio}
              caption="Patience along the riverine woodland"
              meta={leopardPhoto.location}
            />
          </div>
        </div>
      </section>

      {/* SECTION 5 — PHOTOGRAPHY PHILOSOPHY */}
      <section className="section-bordered container" aria-labelledby="philosophy-heading">
        <div className="about-philosophy">
          <div className="about-philosophy__media">
            <EditorialImage
              src={philosophyPhoto.src}
              alt={philosophyPhoto.alt}
              aspectRatio={philosophyPhoto.aspectRatio}
              caption={philosophyPhoto.title}
              meta={philosophyPhoto.location}
            />
          </div>

          <div className="about-philosophy__statement">
            <p className="eyebrow">Philosophy</p>
            <h2 id="philosophy-heading" className="about-philosophy__quote">
              “I do not just want to capture what wildlife looks like. I want to communicate what
              makes it extraordinary.”
            </h2>
            <p className="lead-copy">
              Patience and respect come before everything else. A meaningful wildlife photograph is
              never forced—it grows out of quiet observation, giving animals room to behave
              naturally, and waiting for light and story to meet on their own terms.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 6 — WHAT I SHARE */}
      <section className="section-bordered container" aria-labelledby="share-heading">
        <div className="about-section-head">
          <p className="eyebrow">Three Areas of Focus</p>
          <h2 id="share-heading">What I share</h2>
        </div>

        <div className="about-share">
          <div className="about-share__col">
            <span className="about-share__num">01</span>
            <h3>Wildlife photography</h3>
            <p>
              Documenting wild animals and the ecosystems they inhabit with honesty, natural
              light, and uncropped environmental context.
            </p>
          </div>
          <div className="about-share__col">
            <span className="about-share__num">02</span>
            <h3>Field experiences</h3>
            <p>
              Sharing observations and real encounters from daily guiding—the quiet moments before
              and after the shutter clicks.
            </p>
          </div>
          <div className="about-share__col">
            <span className="about-share__num">03</span>
            <h3>Wildlife education</h3>
            <p>
              Making natural history and animal behaviour accessible through plain-spoken field
              notes and visual stories.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 7 — LOOKING AHEAD */}
      <section className="section-bordered container" aria-labelledby="ahead-heading">
        <div className="about-ahead reading-column">
          <p className="eyebrow">Looking Ahead</p>
          <h2 id="ahead-heading">The journey continues.</h2>
          <p className="lead-copy">
            Every season in the bush brings unfamiliar weather, shifting movements, and new
            questions. I hope to keep refining my craft, deepening my understanding of East
            Africa’s habitats, and reaching a wider audience with thoughtful visual storytelling
            that encourages lasting care for the natural world.
          </p>
        </div>
      </section>

      {/* SECTION 8 — CLOSING CTA */}
      <section className="section-bordered container" aria-labelledby="closing-cta-heading">
        <div className="about-closing">
          <div>
            <p className="eyebrow">Continue Exploring</p>
            <h2 id="closing-cta-heading">Explore the world through my lens.</h2>
          </div>
          <div className="about-closing__actions">
            <Button to="/portfolio" variant="primary">
              View portfolio
            </Button>
            <Button to="/journal" variant="secondary">
              Read my stories
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
