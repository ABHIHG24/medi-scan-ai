import React from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

const Profile = () => {
  const user = useSelector((state) => state.userState.user);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-200">
        <p className="text-xl text-base-content">
          No user data found. Please log in.
        </p>
      </div>
    );
  }
  const img = user
    ? `http://localhost:5000/api/image/${user.profilePhoto}`
    : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQDKWUgyPYinvZYb-8lbLAsCPp4j_toM09lQ&s";

  return (
    <div className="min-h-screen bg-base-200 py-28 px-4">
      <div className="max-w-3xl mx-auto bg-base-100 shadow-2xl rounded-2xl p-8">
        <div className="flex flex-col items-center">
          {/* Avatar */}
          <div className="avatar">
            <div className="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
              <img src={img} alt={user.username} />
            </div>
          </div>
          {/* User Information */}
          <h2 className="mt-4 text-3xl font-bold text-primary">
            {user.username}
          </h2>
          <p className="text-lg text-base-content/70">{user.email}</p>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col md:flex-row gap-4 w-full">
            <NavLink to="/update_profile" className="btn btn-secondary flex-1">
              Edit Profile
            </NavLink>
            <NavLink to="/update_password" className="btn btn-outline flex-1">
              Forgot Password
            </NavLink>
          </div>
        </div>

        {/* Additional Account Details */}
        <div className="mt-8">
          <h3 className="text-2xl font-semibold text-base-content mb-4">
            Account Details
          </h3>
          <div className="grid grid-cols-1 gap-4 text-base-content">
            <div className="flex justify-between">
              <span className="font-medium">Auth Method:</span>
              <span>{user.authMethod}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Role:</span>
              <span>{user.role}</span>
            </div>
            {user.alarmTime && (
              <div className="flex justify-between">
                <span className="font-medium">Alarm Time:</span>
                <span>{user.alarmTime}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="font-medium">Member Since:</span>
              <span>{new Date(user.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
``;
