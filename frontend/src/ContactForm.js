import React, { useState } from 'react';
import axios from 'axios';

const ContactForm = ({ fetchContacts }) => {
    const [form, setForm] = useState({ name: '', email: '', phone: '' });
    const [error, setError] = useState('');

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/contacts', form);
            setForm({ name: '', email: '', phone: '' });
            setError('');
            fetchContacts();
        } catch (err) {
            setError(err.response?.data?.error || 'Something went wrong');
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
            <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
            <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
            <input type="text" name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
            <button type="submit">Add Contact</button>
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </form>
    );
};

export default ContactForm;
