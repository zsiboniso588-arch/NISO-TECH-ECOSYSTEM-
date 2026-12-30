import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="NISO Hub home"><span className="brand-mark" aria-hidden="true">N</span><span className="brand-wordmark">NISO<span>HUB</span></span></Link>
      <nav className="top-nav" aria-label="Main navigation"><Link href="/">Home</Link><Link href="/dashboard">Overview</Link><Link href="/profile">Profile</Link></nav>
      <Link className="header-action" href="/login">Sign in <span aria-hidden="true">↗</span></Link>
    </header>
  );
}
