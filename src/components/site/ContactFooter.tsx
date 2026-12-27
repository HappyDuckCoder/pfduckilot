import { profile } from "@/lib/portfolio";
import CopyEmail from "./CopyEmail";

const ContactFooter = () => (
  <section className="band dark" id="contact">
    <div className="in">
      <h2>Got a seat for a pilot?</h2>
      <a className="mail" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <div className="row">
        <CopyEmail email={profile.email} />
        <a className="btn" href={profile.cv} download>
          Download CV
        </a>
        <a className="btn" href={profile.linkedin}>
          LinkedIn
        </a>
        <a className="btn" href={profile.github}>
          GitHub
        </a>
      </div>
      <footer>
        <span>Tran Hai Duc, also HappyDuckCoder</span>
        <span>Ho Chi Minh City</span>
      </footer>
    </div>
  </section>
);

export default ContactFooter;
