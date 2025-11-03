import { useEffect, useState } from "react";
import { getUserProfile } from "../api/usersApi";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
    const { token } = useAuth();
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        if (token) {
            getUserProfile(token).then(setUser);
        }
    }, [token]);

    if (!user) return <p>Loading...</p>;

    return (
        <div>
            <h2>Profile</h2>
            <p>Username: {user.username}</p>
            <p>Email: {user.email}</p>
        </div>
    );
}
