import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Home() {
  return <div className="page-shell">
    <Navbar />
    <main className="home-main">
      <section className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> A workspace in progress</span>
          <h1>A clearer place<br />for <em>what you make.</em></h1>
          <p className="hero-description">NISO Hub brings the idea of projects, files and connected tools into one considered workspace.</p>
          <p className="preview-note"><strong>Early preview.</strong> This repository currently contains a starter interface and sample dashboard data; account access and workspace tools are not connected yet.</p>
          <div className="hero-actions"><Link className="button button-dark" href="/dashboard">Explore overview <span aria-hidden="true">→</span></Link><Link className="text-link" href="/profile">View profile page</Link></div>
        </div>
        <div className="hero-art" aria-label="Abstract illustration of an organized workspace" role="img">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-sun" />
          <div className="art-card art-card-back"><span className="art-line art-line-short" /><span className="art-line" /><span className="art-line art-line-mid" /></div>
          <div className="art-card art-card-front"><span className="art-card-kicker">YOUR NEXT IDEA</span><span className="art-card-title">Make room<br />for good work.</span><span className="art-card-rule" /><span className="art-card-foot">NISO / 01</span></div>
          <span className="art-spark spark-a">✳</span><span className="art-spark spark-b">✳</span><span className="art-caption">A small beginning, built with intention.</span>
        </div>
      </section>
      <section className="home-bottom"><div><span className="section-index">01 / THE IDEA</span><h2>One home for your creative workflow.</h2></div><p>The project is a foundation for a more unified digital workspace. The current build is intentionally a preview—not a live project manager, file store or connected-app service.</p><Link className="round-link" href="/dashboard" aria-label="Open the dashboard">↗</Link></section>
    </main>
    <Footer />
  </div>;
}
