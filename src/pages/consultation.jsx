import { useNavigate } from "react-router-dom";

function JoinSubSite() {
  const navigate = useNavigate();

  return (
    <button onClick={() => window.location.href = "https://soul-health-care-devices-p4dt.vercel.app/"}>
      Go to Sub Website
    </button>
  );
}