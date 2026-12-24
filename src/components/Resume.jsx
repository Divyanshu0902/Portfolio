import { ArrowUpRight, Download, FileText } from 'lucide-react';
import { profile } from '../data/profile';

export default function Resume() {
  const hasResume = Boolean(profile.resumeUrl);
  const requestResumeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.email
  )}&su=${encodeURIComponent(`Resume Request — ${profile.name}`)}`;

  return (
    <section id="resume" className="section" tabIndex={-1}>
      <div className="container">
        <div className="resume-layout">
          <div>
            <p className="section-eyebrow">06 / Resume</p>
            <h2 className="section-title">
              Resume &amp;
              <br />
              Curriculum Vitae
            </h2>
          </div>

          <div className="resume-panel frame-brackets">
            <div className="resume-panel-header">
              <span className="resume-file">
                <FileText size={15} className="resume-file-icon" aria-hidden="true" />
                <span>Divyanshu_Kumar_Resume.pdf</span>
              </span>
              <span className="resume-status">
                {hasResume ? 'Updated' : 'Coming Soon'}
              </span>
            </div>

            <div className="resume-panel-body">
              <p className="resume-description">
                {hasResume
                  ? 'A concise overview of my education, technical stack, and software projects.'
                  : 'The downloadable PDF version is being prepared and will be linked here soon. In the meantime, feel free to request the latest copy directly via email.'}
              </p>

              <div className="resume-actions">
                {hasResume ? (
                  <>
                    <a
                      className="btn btn--primary"
                      href={profile.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Resume
                      <ArrowUpRight size={16} aria-hidden="true" />
                      <span className="visually-hidden"> (opens in new tab)</span>
                    </a>
                    <a
                      className="btn btn--secondary"
                      href={profile.resumeUrl}
                      download="Divyanshu_Kumar_Resume.pdf"
                    >
                      <Download size={15} aria-hidden="true" />
                      Download PDF
                    </a>
                  </>
                ) : (
                  <a
                    className="btn btn--primary"
                    href={requestResumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Request Resume
                    <ArrowUpRight size={16} aria-hidden="true" />
                    <span className="visually-hidden"> via Gmail (opens in new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
