import profilePic from'./suneelphoto.jpg';
import React from 'react';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <img src="/suneelphoto.jpg" alt="Suneel Yadav" className="profile-pic" />
        <h2>Hello, I'm <span className="typed-text">Suneel Yadav</span></h2>
        <p>I'm a Frontend Developer who builds responsive web apps.</p>
      </div>
    </section>
  );
}

export default Hero;