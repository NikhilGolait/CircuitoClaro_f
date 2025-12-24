import akshad from "../assets/team/akshad.jpeg";
import akshay from "../assets/team/akshay.jpeg";
import nikhil from "../assets/team/nikhil.jpeg";
import ishwari from "../assets/team/shimpli.jpeg";
import vedant from "../assets/team/vedya.jpeg";
import abhishek from "../assets/team/abhi.jpeg";

import "./Team.css";

export default function Team() {
  return (
    <main className="main-content">
      <section className="section" id="team">
        <h2 className="team-title">Our Team</h2>

        <div className="team-grid">
          <div className="team-card">
            <img src={vedant} alt="Mr. Vedant Bhendkar" />
            <h3>Mr. Vedant Bhendkar</h3>
            <p className="designation">Founder & Director</p>
          </div>

          <div className="team-card">
            <img src={abhishek} alt="Mr. Abhishek Modak" />
            <h3>Mr. Abhishek Modak</h3>
            <p className="designation">Co-Founder & Director</p>
          </div>

          <div className="team-card">
            <img src={akshay} alt="Mr. Akshay Kawale" />
            <h3>Mr. Akshay Kawale</h3>
            <p className="designation">CTO</p>
            <p className="experience">
              12+ Years Experience<br />
              R&D Engineer – Indian Army
            </p>
          </div>

          <div className="team-card">
            <img src={akshad} alt="Mr. Akshad Gulhane" />
            <h3>Mr. Akshad Gulhane</h3>
            <p className="designation">CMO</p>
          </div>

          <div className="team-card">
            <img src={nikhil} alt="Mr. Nikhil Golait" />
            <h3>Mr. Nikhil Golait</h3>
            <p className="designation">Software Developer</p>
          </div>

          <div className="team-card">
            <img src={ishwari} alt="Miss Ishwari Kalbande" />
            <h3>Miss Ishwari Kalbande</h3>
            <p className="designation">Designer</p>
          </div>
        </div>
      </section>
    </main>
  );
}
