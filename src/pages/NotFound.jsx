// src/pages/NotFound.jsx
import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-base-200">
      <h1 className="text-5xl font-bold">404 - Page Not Found</h1>
      <p className="mt-4">Sorry, the page you're looking for doesn't exist.</p>
      <Link to="/" className="mt-6 btn btn-primary">
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
