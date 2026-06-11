import React, { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ loading: false, success: null, error: null });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: null, error: null });

    // Client-side validation fallback
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ loading: false, success: false, error: 'Please fill out all fields.' });
      return;
    }

    try {
      // Replace URL with your actual chosen backend service endpoint (e.g., Formspree, Web3Forms, or internal API)
      const response = await fetch('https://web3forms.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: "YOUR_ACCESS_KEY_HERE", // Obtain from your form provider
          ...formData
        }),
      });

      if (response.ok) {
        setStatus({ loading: false, success: true, error: null });
        setFormData({ name: '', email: '', message: '' }); // Clear inputs on success
      } else {
        throw new Error('Failed to send message.');
      }
    } catch (err) {
      setStatus({ loading: false, success: false, error: err.message || 'Something went wrong.' });
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.infoSection}>
        <h2>Let's Talk</h2>
        <p>Have a question or looking to collaborate? Reach out to us directly!</p>
        <div style={styles.details}>
          <p>📧 <strong>Email:</strong> support@example.com</p>
          <p>📞 <strong>Phone:</strong> +1 (555) 019-2834</p>
        </div>
      </div>

      <div style={styles.formSection}>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.fieldGroup}>
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.fieldGroup}>
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.fieldGroup}>
            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
              style={styles.textarea}
            />
          </div>

          <button type="submit" disabled={status.loading} style={styles.button}>
            {status.loading ? 'Sending...' : 'Send Message'}
          </button>

          {status.success && <p style={styles.successMsg}>✓ Message sent successfully!</p>}
          {status.error && <p style={styles.errorMsg}>✗ {status.error}</p>}
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', flexWrap: 'wrap', gap: '40px', padding: '40px', maxWidth: '1000px', margin: '0 auto', fontFamily: 'sans-serif' },
  infoSection: { flex: '1 1 300px' },
  details: { marginTop: '20px', lineHeight: '1.6' },
  formSection: { flex: '1 1 450px', background: '#f9f9f9', padding: '30px', borderRadius: '8px' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  fieldGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
  input: { padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '16px' },
  textarea: { padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '16px', resize: 'vertical' },
  button: { padding: '12px', background: '#EC003F', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '16px', cursor: 'pointer' },
  successMsg: { color: 'green', margin: '0', fontWeight: 'bold' },
  errorMsg: { color: 'red', margin: '0', fontWeight: 'bold' }
};
