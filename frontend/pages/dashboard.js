import Link from 'next/link';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import DashboardCard from '../components/DashboardCard';

export default function Dashboard() {
  return <div className="page-shell">
    <Navbar />
    <div className="workspace-layout"><Sidebar />
      <main className="dashboard-main">
        <div className="breadcrumb"><span>Workspace</span><span aria-hidden="true">/</span><strong>Overview</strong></div>
        <section className="dashboard-heading"><div><span className="eyebrow">THE BIG PICTURE</span><h1>Your workspace,<br className="mobile-break" /> at a glance.</h1><p>A simple starting point for the NISO Hub workspace.</p></div><span className="preview-pill"><span className="eyebrow-dot" /> Interface preview</span></section>
        <div className="data-notice"><span className="notice-icon" aria-hidden="true">i</span><p><strong>Sample figures, not live records.</strong> These fixed example values also appear in the starter dashboard endpoint. The interface does not fetch live data. Projects, files and connected apps are not yet managed here.</p></div>
        <section className="metrics-grid" aria-label="Sample dashboard figures"><DashboardCard title="Active projects" content="12" mark="PR" tone="mint" /><DashboardCard title="Stored files" content="348" mark="FI" tone="peach" /><DashboardCard title="Connected apps" content="7" mark="AP" tone="lilac" /></section>
        <section className="next-step-panel"><div className="next-step-mark" aria-hidden="true">✳</div><div><span className="section-index">A NOTE ON THIS BUILD</span><h2>The foundation is here.<br />The live workspace comes next.</h2><p>Browse the profile screen or return to the NISO Hub introduction. No account or external service is connected in this preview.</p></div><div className="next-step-links"><Link href="/profile">Profile page <span aria-hidden="true">→</span></Link><Link href="/">Back to home <span aria-hidden="true">→</span></Link></div></section>
      </main>
    </div>
    <Footer />
  </div>;
}
