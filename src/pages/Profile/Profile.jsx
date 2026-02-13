import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Profile.css";

function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    role: "Owner",
  });

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });

  const [businesses, setBusinesses] = useState([]);

  useEffect(() => {
    const storedProfile = localStorage.getItem("userProfile");
    const storedBusinesses = localStorage.getItem("userBusinesses");
    const storedName = localStorage.getItem("userName");
    const storedEmail = localStorage.getItem("userEmail");

    if (storedProfile) {
      setProfile(JSON.parse(storedProfile));
    } else {
      setProfile((prev) => ({
        ...prev,
        firstName: storedName || "",
        email: storedEmail || "",
      }));
    }

    if (storedBusinesses) {
      setBusinesses(JSON.parse(storedBusinesses));
    }
  }, []);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswords((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    localStorage.setItem("userProfile", JSON.stringify(profile));
    alert("Profile updated (demo only, not saved to server).");
  };

  const handleSavePassword = (e) => {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirmNewPassword) {
      alert("New passwords do not match.");
      return;
    }
    setPasswords({ currentPassword: "", newPassword: "", confirmNewPassword: "" });
    alert("Password change submitted (demo only).");
  };

  const handleAddBusiness = () => {
    const newBusinesses = [...businesses, { id: Date.now() }];
    setBusinesses(newBusinesses);
    localStorage.setItem("userBusinesses", JSON.stringify(newBusinesses));
    navigate("/business-setup");
  };

  return (
    <div className="page-container">
      <h1 className="page-title">User Profile</h1>

      <div className="profile-grid">
        <div className="card profile-card">
          <h2 className="card-title">Personal Information</h2>
          <form onSubmit={handleSaveProfile} className="card-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  value={profile.firstName}
                  onChange={handleProfileChange}
                  placeholder="Enter first name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  value={profile.lastName}
                  onChange={handleProfileChange}
                  placeholder="Enter last name"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={profile.email}
                  readOnly
                  className="input-readonly"
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={profile.phone}
                  onChange={handleProfileChange}
                  placeholder="Enter phone number"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="role">Role</label>
                <select
                  id="role"
                  name="role"
                  value={profile.role}
                  onChange={handleProfileChange}
                >
                  <option value="Owner">Owner</option>
                  <option value="Manager">Manager</option>
                  <option value="Staff">Staff</option>
                </select>
              </div>
            </div>

            <div className="card-actions">
              <button type="submit" className="btn-primary">
                Save Changes
              </button>
            </div>
          </form>
        </div>

        <div className="card profile-card">
          <h2 className="card-title">Change Password</h2>
          <form onSubmit={handleSavePassword} className="card-form">
            <div className="form-group">
              <label htmlFor="currentPassword">Current Password</label>
              <input
                id="currentPassword"
                name="currentPassword"
                type="password"
                value={passwords.currentPassword}
                onChange={handlePasswordChange}
                placeholder="Enter current password"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="newPassword">New Password</label>
                <input
                  id="newPassword"
                  name="newPassword"
                  type="password"
                  value={passwords.newPassword}
                  onChange={handlePasswordChange}
                  placeholder="Enter new password"
                />
              </div>
              <div className="form-group">
                <label htmlFor="confirmNewPassword">Confirm New Password</label>
                <input
                  id="confirmNewPassword"
                  name="confirmNewPassword"
                  type="password"
                  value={passwords.confirmNewPassword}
                  onChange={handlePasswordChange}
                  placeholder="Re-enter new password"
                />
              </div>
            </div>

            <div className="form-footer">
              <button type="submit" className="btn-primary">
                Save Changes
              </button>
              <button
                type="button"
                className="link-button forgot-password-link"
              >
                Forgot password?
              </button>
            </div>
          </form>
        </div>

        <div className="card profile-card">
          <h2 className="card-title">Add Another Business</h2>
          <p className="card-description">
            Link another business to this account to manage multiple entities
            from one dashboard (demo only).
          </p>
          <div className="card-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={handleAddBusiness}
            >
              Add Business
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
