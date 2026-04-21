import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/choose_role.css";

const ChooseRole = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.add("choose-role-body");

    return () => {
      document.body.classList.remove("choose-role-body");
    };
  }, []);

  const handleRedirect = (role) => {
    navigate(`/login?role=${role}`);
  };

  return (
    <div className="choose-role-page">
      <div className="choose-role-shell">
        <p className="choose-role-kicker">Get Started</p>
        <h1 className="choose-role-title">Choose Your Workspace</h1>
        <p className="choose-role-subtitle">
          Select the role that matches your goal and continue with the right onboarding flow.
        </p>

        <div className="choose-role-grid">
          <article className="choose-role-card">
            <p className="role-badge">Client Mode</p>
            <h2>Hire Expert Freelancers</h2>
            <p>Post projects, compare profiles, and collaborate with verified professionals.</p>
            <ul>
              <li>Project posting and proposal review</li>
              <li>Transparent communication workflow</li>
              <li>Secure delivery and payment process</li>
            </ul>
            <button
              className="choose-role-btn"
              onClick={() => handleRedirect("client")}
            >
              Continue as Client
            </button>
          </article>

          <article className="choose-role-card">
            <p className="role-badge">Freelancer Mode</p>
            <h2>Grow Your Career</h2>
            <p>Showcase your skills, find quality opportunities, and build long-term trust.</p>
            <ul>
              <li>Professional profile visibility</li>
              <li>Access to active project opportunities</li>
              <li>Structured collaboration with clients</li>
            </ul>
            <button
              className="choose-role-btn"
              onClick={() => handleRedirect("freelancer")}
            >
              Continue as Freelancer
            </button>
          </article>
        </div>

        
      </div>
    </div>
  );
};

export default ChooseRole;
