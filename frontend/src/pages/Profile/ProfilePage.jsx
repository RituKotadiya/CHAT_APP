import React, { useState } from "react";
import "./ProfilePage.css";

function WhatsAppProfile() {
  const [name, setName] = useState("John Doe");
  const [about, setAbout] = useState("Hey there! I am using WhatsApp");
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingAbout, setIsEditingAbout] = useState(false);
  const [profilePic, setProfilePic] = useState(
    "https://i.pravatar.cc/150"
  );

  // Handle profile picture change
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setProfilePic(imageURL);
    }
  };

  return (
    <div className="profile-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <img src={profilePic} alt="User" className="avatar-small" />
          <h3>Profile</h3>
        </div>
      </div>

      {/* Profile Content */}
      <div className="profile-content">
        <div className="profile-card">
          {/* Profile Picture */}
          <div className="avatar-wrapper">
            <img src={profilePic} alt="Profile" className="avatar-large" />
            <label className="camera-icon">
              📷
              <input type="file" accept="image/*" onChange={handleImageChange} />
            </label>
          </div>

          {/* Name */}
          <div className="info">
            <label>Your name</label>
            {isEditingName ? (
              <input
                className="edit-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={() => setIsEditingName(false)}
                autoFocus
              />
            ) : (
              <div className="value" onClick={() => setIsEditingName(true)}>
                {name} ✏️
              </div>
            )}
          </div>

          <p className="hint">
            This name will be visible to your WhatsApp contacts.
          </p>

          {/* About */}
          <div className="info">
            <label>About</label>
            {isEditingAbout ? (
              <input
                className="edit-input"
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                onBlur={() => setIsEditingAbout(false)}
                autoFocus
              />
            ) : (
              <div className="value" onClick={() => setIsEditingAbout(true)}>
                {about} ✏️
              </div>
            )}
          </div>

          {/* Phone */}
          <div className="info">
            <label>Phone</label>
            <div className="value">+91 98765 43210</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WhatsAppProfile;
