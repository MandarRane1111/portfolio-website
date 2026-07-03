import React from 'react';

function Resume() {
  return (
    <section id="resume" style={{ padding: '60px 20px', backgroundColor: '#f8f9fa', textAlign: 'center' }}>
      <h2>Academic & Professional Timeline</h2>
      <p style={{ maxWidth: '600px', margin: '10px auto 20px auto' }}>
        Bachelor of Accounting and Finance (BAF) — Mumbai University
      </p>
      
      <a 
        href="/Mandar_Rane_Resume.pdf" 
        download="Mandar_Rane_Resume.pdf"
        style={{ 
          display: 'inline-block',
          textDecoration: 'none',
          padding: '10px 20px', 
          backgroundColor: '#007bff', 
          color: '#fff', 
          border: 'none', 
          borderRadius: '4px', 
          cursor: 'pointer', 
          fontWeight: 'bold' 
        }}
      >
        Download Professional CV
      </a>
    </section>
  );
}

export default Resume;