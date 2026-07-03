import React from 'react';

const projectList = [
  { id: 1, title: 'Victory Laptops', desc: 'Static Website where user can see multiple laptops.' },
  { id: 2, title: 'Crypto Dashboard', desc: 'Fully Functional Website where user can user can track the various assets listed in share markte and track it. Also user can add it to watchlist.' },
  { id: 3, title: 'Student Management System', desc: 'In this website user can do CRUD operations. User can add, update, delete or update student. User can also do CRUD operations for marks with subject.' }
];

function Projects() {
  return (
    <section id="projects" style={{ padding: '60px 20px', backgroundColor: '#f8f9fa' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <h2>Featured Projects</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '20px' }}>
          {projectList.map(project => (
            <div key={project.id} style={{ padding: '20px', background: '#fff', border: '1px solid #ddd', borderRadius: '8px' }}>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;