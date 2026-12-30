import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Login() {
  function handlePreviewSubmit(event) { event.preventDefault(); }
  return <div className="page-shell"><Navbar /><main className="login-wrap"><section className="login-card">
    <span className="login-mark" aria-hidden="true">N</span><span className="eyebrow">WELCOME BACK</span><h1>Sign in to NISO</h1>
    <p className="login-copy">This sign-in screen is a visual preview. Authentication is not connected in this starter.</p>
    <form onSubmit={handlePreviewSubmit}><label htmlFor="username">Username</label><input id="username" name="username" type="text" placeholder="Your username" autoComplete="username" disabled /><label htmlFor="password">Password</label><input id="password" name="password" type="password" placeholder="Your password" autoComplete="current-password" disabled /><button className="button button-dark login-button" type="submit" disabled>Sign-in is not available yet</button></form>
    <Link className="text-link login-back" href="/">← Back to home</Link>
  </section></main><Footer /></div>;
}
