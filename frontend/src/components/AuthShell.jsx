import { Link } from 'react-router-dom';

function AuthShell({ title, subtitle, imageUrl, footerText, footerAction, footerLink, children }) {
  return (
    <main className="auth-page">
      <div className="container-fluid px-0">
        <div className="row g-0 min-vh-100">
          <div className="col-lg-6 d-none d-lg-block">
            <section
              className="auth-visual h-100"
              style={{ backgroundImage: `linear-gradient(140deg, rgba(11, 42, 74, 0.7), rgba(2, 15, 38, 0.75)), url(${imageUrl})` }}
            >
              <div className="auth-visual-content">
                <span className="badge rounded-pill text-bg-light px-3 py-2">JTech Practical</span>
                <h1 className="auth-hero-title mt-4">Student Performance Platform</h1>
                <p className="auth-hero-copy mb-0">
                  Manage student records, track marks, and keep the team aligned with a clean workflow.
                </p>
              </div>
            </section>
          </div>
          <div className="col-12 col-lg-6 d-flex align-items-center">
            <section className="auth-panel w-100">
              <div className="auth-card card border-0 shadow-lg">
                <div className="card-body p-4 p-md-5">
                  <h2 className="auth-title">{title}</h2>
                  <p className="auth-subtitle">{subtitle}</p>
                  {children}
                  <p className="auth-footer text-center mb-0 mt-4">
                    {footerText}{' '}
                    <Link className="auth-footer-link" to={footerLink}>
                      {footerAction}
                    </Link>
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

export default AuthShell;
