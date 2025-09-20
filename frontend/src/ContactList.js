import React from 'react';
import axios from 'axios';

const ContactList = ({ contacts, fetchContacts }) => {

    const deleteContact = async id => {
        await axios.delete(`http://localhost:5000/contacts/${id}`);
        fetchContacts();
    };

    return (
        <div>
            {contacts.map(contact => (
                <div key={contact.id} className="contact-card">
                    <div className="contact-info">
                        <strong>{contact.name}</strong>
                        <span>{contact.email}</span>
                        <span>{contact.phone}</span>
                    </div>
                    <button onClick={() => deleteContact(contact.id)}>Delete</button>
                </div>
            ))}
        </div>
    );
};

export default ContactList;

