import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="appShell">
      <div className="dashWrap">
        <header className="dashHeader">
          <div>
            <h1 className="dashTitle">Dashboard</h1>
            <p className="dashSub">Signed in as admin</p>
          </div>
          <button className="btn" onClick={handleLogout}>
            Logout
          </button>
        </header>

        <section className="statGrid" aria-label="Summary cards">
          <div className="statCard">
            <div className="statLabel">Status</div>
            <div className="statValue">Authenticated</div>
          </div>
          <div className="statCard">
            <div className="statLabel">Role</div>
            <div className="statValue">Admin</div>
          </div>
          <div className="statCard">
            <div className="statLabel">Route</div>
            <div className="statValue">/dashboard</div>
          </div>
        </section>
      </div>
    </div>
  );
}
