import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Profile() {
  return <div className="page-shell"><Navbar /><main className="simple-page profile-page">
    <span className="eyebrow">YOUR SPACE</span><h1>A profile,<br /><em>ready to take shape.</em></h1>
    <p className="simple-copy">This is a profile-page preview. User accounts and profile data are not implemented in this starter yet, so no personal details are shown here.</p>
    <div className="profile-placeholder"><span className="profile-orb" aria-hidden="true">N</span><div><strong>Profile details will live here</strong><span>No account is connected in this preview.</span></div><span className="coming-soon">NOT CONNECTED</span></div>
    <Link className="button button-dark" href="/dashboard">Return to overview <span aria-hidden="true">→</span></Link>
  </main><Footer /></div>;
}
