import React from 'react';

const Parmeshwar: React.FC = () => {
  return (
    <div style={{ maxWidth: '960px', margin: '0 auto', padding: '32px 24px', fontFamily: 'sans-serif', lineHeight: 1.65 }}>
      <h1 style={{ fontSize: '2rem', borderBottom: '1px solid #ccc', paddingBottom: '8px' }}>
        Parmeshwar Sutar
      </h1>
      <p style={{ color: '#555', marginBottom: '24px' }}>
        Tech Entrepreneur · Founder of INDlop · Digital Product Builder
      </p>

      {/* Infobox */}
      <div style={{ float: 'right', width: '280px', margin: '0 0 20px 24px', border: '1px solid #ccc', borderRadius: '6px', overflow: 'hidden', fontSize: '14px' }}>
        <div style={{ background: '#0d6efd', color: '#fff', textAlign: 'center', padding: '10px', fontWeight: 600 }}>
          Parmeshwar Sutar
        </div>
        <div style={{ padding: '10px', background: '#f8f9fa' }}>
          <p><strong>Born:</strong> 24 August 2004, Hadapsar, Pune</p>
          <p><strong>Profession:</strong> Tech Entrepreneur</p>
          <p><strong>Known for:</strong> Founder of INDlop</p>
          <p><strong>Website:</strong> indlop.com</p>
        </div>
      </div>

      <p>
        <strong>Parmeshwar Sutar</strong> is an Indian tech entrepreneur and digital product builder.
        He is the founder of <strong>INDlop</strong> and focuses on building technology-driven platforms.
      </p>

      <h2>Early Life & Education</h2>
      <p>Born on 24 August 2004 in Hadapsar, Pune. Completed schooling in Manakeshwar, Dharashiv, and 12th standard before joining an IT college in Pune.</p>

      <h2>Career</h2>
      <ul>
        <li><strong>INDlop</strong> – Founder (Social networking platform)</li>
        <li><strong>NOLF</strong> – Founder (URL shortener)</li>
        <li><strong>LinkNolf</strong> – Link management system</li>
      </ul>

      <h2>Projects</h2>
      <ul>
        <li><a href="https://indlop.com" target="_blank" rel="noreferrer">indlop.com</a></li>
        <li><a href="https://nolf.in" target="_blank" rel="noreferrer">nolf.in</a></li>
        <li><a href="https://link.indlop.com" target="_blank" rel="noreferrer">link.indlop.com</a></li>
      </ul>

      <h2>Contact</h2>
      <p>Email: sutarparmeshwar49@gmail.com</p>

      <div style={{ clear: 'both' }}></div>
    </div>
  );
};

export default Parmeshwar;
