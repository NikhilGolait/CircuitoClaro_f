import img22 from "../assets/conducted/img22.jpeg";
import img21 from "../assets/conducted/img21.jpeg";
import img11 from "../assets/conducted/img11.jpeg";
import img31 from "../assets/conducted/img31.jpeg";
import img32 from "../assets/conducted/img32.jpeg";
import img41 from "../assets/conducted/img41.jpeg";
import img51 from "../assets/conducted/img51.jpeg";
import img52 from "../assets/conducted/img52.jpeg";
import img61 from "../assets/conducted/img61.jpeg";
import img62 from "../assets/conducted/img62.jpeg";
import img71 from "../assets/conducted/img71.jpeg";
import img72 from "../assets/conducted/img72.jpeg";
import img73 from "../assets/conducted/img73.jpeg";
import img81 from "../assets/conducted/img81.jpeg";
import img82 from "../assets/conducted/img82.jpeg";
import img9 from "../assets/conducted/img9.jpeg";


import "./Services.css";

export default function Services() {
  return (
    <main className="main-content">
      {/* OUR SERVICES */}
      <section className="section">
        <h1>Our Services</h1>

        <p>
          At <strong>CircuitoClaro Solutions Pvt. Ltd.</strong>, we deliver
          industry-focused, hands-on learning programs that bridge the gap
          between academic knowledge and real-world applications.
        </p>

        <div className="services-grid">
          <div className="service-card">
            <h3>Robotics & Smart Automation Training</h3>
            <p>Hands-on robotics, automation logic, sensors, and controllers.</p>
          </div>

          <div className="service-card">
            <h3>Drone Technology & Aeromodelling Programs</h3>
            <p>Drone design, aerodynamics, assembly, flight control & safety.</p>
          </div>

          <div className="service-card">
            <h3>IoT, Embedded Systems & ESP-based Learning</h3>
            <p>ESP boards, sensors, IoT architecture, and real-time projects.</p>
          </div>

          <div className="service-card">
            <h3>Artificial Intelligence & Coding Curriculum</h3>
            <p>Logic building, AI fundamentals, and modern coding practices.</p>
          </div>

          <div className="service-card">
            <h3>ATL & Innovation Lab Setup</h3>
            <p>Complete setup aligned with government & institutional norms.</p>
          </div>

          <div className="service-card">
            <h3>Faculty Development & Teacher Certification</h3>
            <p>Future-ready training programs for educators.</p>
          </div>
        </div>
      </section>

      {/* WHAT WE HAVE CONDUCTED */}
      <section className="section">
        <h2>Our Services</h2>

        <p>
          We have successfully conducted technical workshops, innovation camps,
          and hands-on STEM programs across schools and institutions.
        </p>

        <div className="conducted-grid">
          <div className="conducted-card">
            <img src={img9} alt="Robotics Workshop" />
            <h4>MoU Signed with SGBAU Research Incubation & Foundation Center Amravati</h4>
          </div>

          <div className="conducted-card">
            <img src={img11} alt="IoT Training" />
            <h4>2 days training at Ambala Cant</h4>
          </div>

          <div className="conducted-card">
            <img src={img21} alt="Drone Workshop" />
            <img src={img22} alt="Drone Workshop" />
            <h4>Our Core Team is Mentor at IIT Kanpur Boeing Aeromodelling Workshop</h4>
            
          </div>


          <div className="conducted-card">
            <img src={img31} alt="Teacher Training" />
            <img src={img32} alt="Teacher Training" />
            <h4>2 days workshop at Chandigarh University </h4>
          </div>

          <div className="conducted-card">
            <img src={img41} alt="Teacher Training" />
            <img src={img51} alt="Innovation Camp" />
            <img src={img52} alt="Innovation Camp" />
            <h4>6 days workshop at Gurukul School Digras</h4>
          </div>

          <div className="conducted-card">
            <img src={img61} alt="Teacher Training" />
            <img src={img62} alt="Teacher Training" />
            <h4>2 days Project development workshop at Vimlabai Deshmukh Mahavidyalay  Amravati </h4>
          </div>


          <div className="conducted-card">
            <img src={img71} alt="Teacher Training" />
            <img src={img72} alt="Teacher Training" />
            <img src={img73} alt="Teacher Training" />
            <h4>Guest lecture at Bhavarilal Samra High School Amravati </h4>
          </div>

          <div className="conducted-card">
            <img src={img81} alt="Teacher Training" />
            <img src={img82} alt="Teacher Training" />
            <h4>2 days Robotics Workshop at Shri Ramkrishna Kridavidyalay</h4>
          </div>
        </div>
      </section>
    </main>
  );
}
