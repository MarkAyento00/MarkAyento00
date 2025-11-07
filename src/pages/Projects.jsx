import React from 'react'

const SAMPLE = [
  {title:'Project Alpha',desc:'A React app that does X.',tech:'React, Vite, CSS',link:'#'},
  {title:'Project Beta',desc:'A small API and UI demo.',tech:'Node, Express, React',link:'#'},
  {title:'Project Gamma',desc:'Data viz and charts.',tech:'D3, React',link:'#'}
]

export default function Projects(){
  return (
    <section id="projects" className="section container">
      <h2>Projects</h2>
      <div className="projects-grid">
        {SAMPLE.map(p=> (
          <article key={p.title} className="card">
            <h3>{p.title}</h3>
            <p className="muted">{p.desc}</p>
            <p><small className="muted">{p.tech}</small></p>
            <p><a href={p.link}>View project</a></p>
          </article>
        ))}
      </div>
    </section>
  )
}
