import React from 'react';

const coreSkills = ['HTML5/CSS3', 'BootStrap', 'JavaScript', 'React.js', 'MySQL'];

function Skills() {
  return (
    <section id="skills" style={{ padding: '60px 20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Technical Expertise</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '20px' }}>
        {coreSkills.map(skill => (
          <span key={skill} style={{ padding: '8px 16px', backgroundColor: '#e9ecef', borderRadius: '20px', fontWeight: '500' }}>
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Skills;