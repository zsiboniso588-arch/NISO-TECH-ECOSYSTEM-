import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Workspace navigation">
      <p className="sidebar-label">YOUR SPACE</p>
      <nav className="side-nav">
        <Link className="side-link side-link-active" href="/dashboard"><span className="side-icon" aria-hidden="true">◫</span>Overview</Link>
        <span className="side-link side-link-disabled" aria-disabled="true" title="Projects are not connected in this preview"><span className="side-icon" aria-hidden="true">▤</span>Projects <small>Preview</small></span>
        <span className="side-link side-link-disabled" aria-disabled="true" title="File management is not connected in this preview"><span className="side-icon" aria-hidden="true">▧</span>Files <small>Preview</small></span>
        <span className="side-link side-link-disabled" aria-disabled="true" title="App integrations are not connected in this preview"><span className="side-icon" aria-hidden="true">✳</span>Connected apps <small>Preview</small></span>
        <Link className="side-link" href="/profile"><span className="side-icon" aria-hidden="true">◉</span>Profile</Link>
        <span className="side-link side-link-disabled" aria-disabled="true" title="Settings are not available in this preview"><span className="side-icon" aria-hidden="true">⚙</span>Settings <small>Preview</small></span>
      </nav>
      <div className="sidebar-note"><span className="sidebar-note-dot" aria-hidden="true"/><div><strong>Starter preview</strong><span>Some features are not connected yet.</span></div></div>
    </aside>
  );
}
