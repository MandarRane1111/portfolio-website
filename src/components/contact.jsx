import React, { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message successfully transmitted!');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" style={{ padding: '60px 20px', maxWidth: '500px', margin: '0 auto' }}>
      <h2>Get In Touch</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
        <input 
          type="text" 
          placeholder="Name" 
          value={form.name} 
          onChange={e => setForm({...form, name: e.target.value})} 
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }} 
          required 
        />
        <input 
          type="email" 
          placeholder="Email" 
          value={form.email} 
          onChange={e => setForm({...form, email: e.target.value})} 
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }} 
          required 
        />
        <textarea 
          placeholder="Message" 
          value={form.message} 
          onChange={e => setForm({...form, message: e.target.value})} 
          rows="5" 
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc', resize: 'vertical' }} 
          required 
        />
        <button type="submit" style={{ padding: '12px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;