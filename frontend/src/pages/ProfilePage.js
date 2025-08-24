import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import "./ProfilePage.css";  // <-- import CSS

function ProfilePage() {
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user?._id) {
      fetch(`http://localhost:5000/api/auth/profile/${user._id}`)
        .then((res) => res.json())
        .then(setProfile)
        .catch((err) => setError(err.message));
    }
  }, [user]);

  if (!user) return <p className="profile-error">⚠️ No user logged in</p>;
  if (error) return <p className="profile-error">❌ Error: {error}</p>;
  if (!profile) return <p>Loading profile...</p>;

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>Welcome, {profile.name}</h2>
        <p><b>Email:</b> {profile.email}</p>
      </div>
    </div>
  );
}

export default ProfilePage;
