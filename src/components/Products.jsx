import "./Product.css";

import robotics from "../assets/products/robotics-kit.jpg";
import drone from "../assets/products/drone-kit.jpg";
import iot from "../assets/products/iot-kit.jpg";
import ai from "../assets/products/ai-kit.jpg";
import atl from "../assets/products/atl-lab.jpg";
import training from "../assets/products/training-kit.jpg";

export default function Product() {
  return (
    <main className="main-content">
      <section className="section">
        <h1>Our Products</h1>

        <p className="section-intro">
          We design and deliver high-quality educational and innovation-focused
          products that enable hands-on learning, experimentation, and
          real-world skill development.
        </p>

        <div className="product-grid">
          <div className="product-card">
            <img src={robotics} alt="Robotics Training Kit" />
            <h3>Robotics Training Kit</h3>
            <p>
              Complete robotics kit designed for beginners and advanced learners
              to understand mechanics, sensors, and automation.
            </p>
          </div>

          <div className="product-card">
            <img src={drone} alt="Drone Learning Kit" />
            <h3>Drone Technology Kit</h3>
            <p>
              Learn aerodynamics, drone assembly, flight control, and safety
              standards with hands-on components.
            </p>
          </div>

          <div className="product-card">
            <img src={iot} alt="IoT Learning Kit" />
            <h3>IoT & Embedded Systems Kit</h3>
            <p>
              ESP-based learning kit for IoT architecture, sensors,
              communication protocols, and live projects.
            </p>
          </div>

          <div className="product-card">
            <img src={ai} alt="AI Learning Kit" />
            <h3>AI & Coding Learning Kit</h3>
            <p>
              Curriculum-driven kit covering coding fundamentals, logic
              building, and artificial intelligence concepts.
            </p>
          </div>

          <div className="product-card">
            <img src={atl} alt="ATL Innovation Lab" />
            <h3>ATL & Innovation Lab Setup</h3>
            <p>
              Complete ATL and innovation lab setup solutions aligned with
              government and institutional requirements.
            </p>
          </div>

          <div className="product-card">
            <img src={training} alt="Training Support Kit" />
            <h3>Training & Mentorship Kits</h3>
            <p>
              Structured training kits and mentorship tools for institutions,
              educators, and engineering students.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
