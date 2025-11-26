import axios from 'axios';
import React from 'react'
import User from './User';
import { useEffect } from 'react';


const ListUsers = () => {
    const [users, setUsers] = React.useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get('https://jsonplaceholder.typicode.com/users');

                setUsers(response.data);

            } catch (error) {
                console.log(error.message);
            }
        }
        fetchUsers();
    }, []);
    return (
        <section className="list-users">
                <div className="list-users__intro">
                        <p className="eyebrow">Community</p>
                        <h1>Active members</h1>
                        <p className="tagline">Fresh profiles pulled from JSONPlaceholder so you can preview a richer directory layout.</p>
                </div>
                <div className="user-grid">
                        {users.map((user) => (
                                <User key={user.id} user={user} />
                        ))}
                </div>
        </section>
    )
}

export default ListUsers