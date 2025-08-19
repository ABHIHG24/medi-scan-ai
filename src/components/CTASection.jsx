import { Link } from "react-router-dom";

const CTASection = ({ title, description, link }) => {
  return (
    <div className="bg-base-100 shadow-lg p-6 rounded-2xl text-center transition-transform hover:scale-105">
      <h2 className="text-xl font-bold text-accent">{title}</h2>
      <p className="text-base-content mt-2">{description}</p>
      <Link to={link} className="btn btn-success mt-4">
        Get Started
      </Link>
    </div>
  );
};

export default CTASection;
