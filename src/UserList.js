import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UserList = () => {
    const [listOfUser, setListOfUser] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                // Using axios to get data from jsonplaceholder
                const response = await axios.get('https://jsonplaceholder.typicode.com/users');
                setListOfUser(response.data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    if (loading) return <div className="loader">Loading users...</div>;
    if (error) return <div className="error">Error: {error}</div>;

    return (
        <div className="user-list-container">
            <h1 className="title">Member Directory</h1>
            <div className="user-grid">
                {listOfUser.map(user => (
                    <div key={user.id} className="user-card">
                        <div className="user-avatar">
                            {user.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                        </div>
                        <div className="user-info">
                            <h3>{user.name}</h3>
                            <p className="username">@{user.username}</p>
                            <p className="email">
                                <span>📧</span> {user.email}
                            </p>
                            <p className="company">
                                <span>🏢</span> {user.company.name}
                            </p>
                            <div className="user-details">
                                <p><strong>City:</strong> {user.address.city}</p>
                                <p><strong>Website:</strong> {user.website}</p>
                                <p><strong>Phone:</strong> {user.phone}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UserList;
