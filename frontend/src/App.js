import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ContactForm from './ContactForm';
import ContactList from './ContactList';
import './App.css';

function App() {
    const [contacts, setContacts] = useState([]);
    
    const fetchContacts = async () => {
        const res = await axios.get('http://localhost:5000/contacts');
        setContacts(res.data);
    };

    useEffect(() => { fetchContacts(); }, []);

    return (
        <div className="container">
            <h2>Contact Book</h2>
            <ContactForm fetchContacts={fetchContacts} />
            <ContactList contacts={contacts} fetchContacts={fetchContacts} />
        </div>
    );
}

export default App;
