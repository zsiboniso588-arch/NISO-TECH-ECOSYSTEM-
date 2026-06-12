import Navbar from '../components/Navbar';

export default function Dashboard() {
  return (
    <div>
      <Navbar />
      <h1>NISO Hub Dashboard</h1>
      <div className="grid">
        <div className="card">
          <h3>Projects</h3>
          <p>12 Active Projects</p>
        </div>
        <div className="card">
          <h3>Files</h3>
          <p>348 Stored Files</p>
        </div>
        <div className="card">
          <h3>Connected Apps</h3>
          <p>7 Connected</p>
        </div>
      </div>
    </div>
  );
}
