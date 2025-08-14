/*import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Hello, I'm Suneel Yadav</h1>
        <p>This is my portfolio built with React.</p>
      </header>
    </div>
  );
}

export default App;
*/
// File: App.js

import React, { useEffect } from 'react';
import './App.css';
import profilePic from './suneelphoto.jpg';

function App() {
  useEffect(() => {
    // Toggle menu
    const toggleMenu = () => {
      const nav = document.getElementById("nav-links");
      nav.classList.toggle("show");
    };

    document.querySelector(".hamburger")?.addEventListener("click", toggleMenu);

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))?.scrollIntoView({
          behavior: "smooth"
        });
      });
    });

    // Typewriter Effect
    const words = ["Frontend Developer", "React Developer", "Web Designer", "I am a cpp developer"];
    let i = 0;
    let textPos = 0;
    let speed = 150;
    let typedText = document.querySelector(".typed-text");

    /*const typeEffect = () => {
      if(textPos === 0) typedText.textContent='';
      if (textPos < words[i].length) {
        typedText.textContent += words[i].charAt(textPos);
        textPos++;
        setTimeout(typeEffect, speed);
      } else {
        setTimeout(eraseEffect, 1500);
      }
    };

    const eraseEffect = () => {
      if (textPos > 0) {
        typedText.textContent = words[i].substring(0, textPos - 1);
        textPos--;
        setTimeout(eraseEffect, speed);
      } else {
        i = (i + 1) % words.length;
        setTimeout(typeEffect, speed);
      }
    };
    */
   const typeEffect = () => {
  if (!typedText) return;

  typedText.textContent = words[i].substring(0, textPos); // ✅ overwrite each frame

  if (textPos < words[i].length) {
    textPos++;
    setTimeout(typeEffect, speed);
  } else {
    setTimeout(eraseEffect, 1500);
  }
};

const eraseEffect = () => {
  if (!typedText) return;

  typedText.textContent = words[i].substring(0, textPos); // ✅ clean slice

  if (textPos > 0) {
    textPos--;
    setTimeout(eraseEffect, speed);
  } else {
    i = (i + 1) % words.length;
    setTimeout(typeEffect, speed);
  }
};

    typeEffect();
  }, []);

  return (
    <>
      <header>
        <nav className="navbar">
          <h1 className="logo">Suneel.Yadav</h1>
          <div className="hamburger">☰</div>
          <ul className="nav-links" id="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="hero-content">
          <img src={profilePic} alt="Suneel Yadav" className="profile-pic" />
          <h2>Hello, I'm <span className="typed-text"></span></h2>
          <p>I'm a Frontend Developer who builds responsive web apps.</p>
        </div>
      </section>

      <section id="skills" className="skills">
        <h2>My Skills</h2>
        <ul>
          <li id="h">HTML</li>
          <li id="h">CSS</li>
          <li id="i">JavaScript</li>
          <li id="i">React</li>
          <li id="ij">C Programming</li>
          <li>Object Oriented Programming</li>
          <li id="f">Java</li>
          <li id="f">Canva</li>
          <li id="f">Figma</li>
        </ul>
      </section>

      <section id="projects" className="projects">
        <h2>Projects -&gt;</h2>
        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>A personal portfolio built using HTML, CSS and JS.</p>
        </div>
        <div className="project-card">
          <h3>Weather App</h3>
          <p>React-based weather app using OpenWeather API.</p>
        </div>
      </section>

      <section id="contact" className="contact">
        <h2>Contact Me</h2>
        <form>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required></textarea>
          <button type="submit">Send</button>
        </form>
      </section>

      <footer>
        <p>© 2025 Suneel Yadav | All Rights Reserved</p>
      </footer>
    </>
  );
}

export default App;