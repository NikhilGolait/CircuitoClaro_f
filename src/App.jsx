import logo from "./assets/CircuitoClaro.png";
import Navbar from "./components/Navbar";
import Services from "./components/Services";
// import ServiceDetail from "./pages/ServiceDetail";
import "./App.css";
import Carousel from "./components/Carousel";
import Team from "./components/Team";
import Contact from "./components/Contact";

// inside <main className="main-content">


import { Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <main className="main-content">
                <Carousel />

              {/* <Services /> */}

              {/* About Us */}
              <section className="section" id="about">
                {/* <img
                  src={logo}
                  alt="CircuitoClaro Logo"
                  className="navbar-logo"
                /> */}

                <h1>About Us</h1>

                <p>
                  <strong>CircuitoClaro Solutions Pvt. Ltd.</strong> is a
                  technology-driven education company dedicated to empowering
                  the next generation of innovators. With a focus on practical
                  learning, emerging technologies, and real-world skill
                  development, we aim to redefine how students learn STEM and
                  engineering concepts.
                </p>

                <p>
                  We specialize in{" "}
                  <strong>
                    Robotics, Automation, IoT, Drone Technology, AI-based
                    Learning, and Embedded Systems
                  </strong>
                  , delivering hands-on experiences through workshops,
                  innovation labs, and structured training programs.
                </p>
              </section>

              {/* Vision */}
              <section className="section" id="vision">
                <h2>Our Vision</h2>
                <p>
                  To create a strong ecosystem of innovation and technical
                  education where students gain confidence, creativity, and
                  future-ready skills.
                </p>
              </section>

              {/* Mission */}
              <section className="section" id="mission">
                <h2>Our Mission</h2>
                <p>✔️ To make advanced technology learning accessible for every student</p>
                <p>✔️ To deliver industry-oriented, hands-on education</p>
                <p>✔️ To support institutions in establishing Innovation & STEM infrastructure</p>
                <p>✔️ To nurture problem-solvers, innovators, and future technocrats</p>
              </section>

              {/* Municipality */}
              <section className="section" id="municipality">
                <h2>Our Focus on Municipality Schools</h2>

                <p>
                  We believe technology and innovation should be accessible to
                  all—not just a selected group of students.
                </p>

                <p>* Establishing STEM and Robotics Labs</p>
                <p>* Providing affordable hands-on courses</p>
                <p>* Training teachers with future-ready methodologies</p>
                <p>* Organizing competitions & innovation camps</p>
              </section>

              {/* NGO */}
              <section className="section" id="ngo">
                <h2>Proud Association With Avishkar Foundation (NGO)</h2>

                <p>
                  We are proudly tied up with <strong>Avishkar Foundation NGO </strong>
                  to promote accessible technological learning.
                </p>

                <p>* STEM education for underprivileged students</p>
                <p>* Support for government innovation programs</p>

              </section>
            </main>
          }
          />

        {/* SERVICE DETAIL PAGE */}
        <Route path="/Services" element={<Services/>} />
         <Route path="/Team" element={<Team />} />
         <Route path = "/Contact" element ={<Contact/>}/>
      </Routes>
      <footer/>
    </div>
  );
}
