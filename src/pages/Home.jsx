import React from 'react'

export default function Home(){
  return (
    <section id="home" className="section hero container">
      <div className="intro">
        <h1>Hi — I'm Your Name</h1>
        <p className="muted">Front-end Engineer. I build accessible, fast, and delightful web experiences.</p>
        <p>
          Welcome to my portfolio. Scroll to see projects, learn about my background, or get in touch.
        </p>
      </div>
      <div className="card">
        <p><strong>Available for hire</strong></p>
        <p className="muted">Open to freelance and full-time roles. <a href="#contact">Contact me</a>.</p>
      </div>
    </section>
  )
}
