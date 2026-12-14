import { useState } from 'react';
import { Award, ExternalLink, Maximize2, X } from 'lucide-react';
import { CertificateItem, portfolioData } from '../../data/portfolio';

export function CertificatesSection() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  return (
    <section id="certificates" className="section-shell">
      <div className="mb-8 max-w-2xl">
        <span className="badge-pill mb-3">
          <Award className="h-3.5 w-3.5" />
          Verified Credentials
        </span>
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          Certificates &amp; <span className="text-gradient">Achievements</span>
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {portfolioData.certificates.map((cert) => (
          <article
            key={`${cert.issuer}-${cert.title}`}
            className="glass-card flex flex-col overflow-hidden transition hover:border-cyan-400/45"
          >
            {cert.imageUrl ? (
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="group relative aspect-[16/11] w-full overflow-hidden border-b border-cyan-400/15 bg-slate-950/70 text-left focus:outline-none"
                aria-label={`View ${cert.title} certificate`}
              >
                <img
                  src={cert.imageUrl}
                  alt={`${cert.title} — ${cert.issuer}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg border border-cyan-400/30 bg-[#050816]/80 px-2.5 py-1 font-mono text-[11px] text-cyan-200 backdrop-blur-md">
                  <Maximize2 className="h-3 w-3" />
                  Zoom
                </span>
              </button>
            ) : (
              <div className="flex aspect-[16/11] w-full flex-col items-center justify-center border-b border-purple-400/20 bg-gradient-to-br from-cyan-500/10 via-[#0a1026] to-purple-500/15 p-5 text-center">
                <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/15 text-cyan-300">
                  <Award className="h-6 w-6" />
                </span>
                <p className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                  {cert.issuer}
                </p>
              </div>
            )}

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <p className="font-mono text-xs text-purple-300">{cert.date}</p>
                <h3 className="mt-1.5 font-display text-base font-semibold leading-snug text-white">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{cert.issuer}</p>
              </div>

              {(cert.credentialId || cert.verifyUrl) && (
                <div className="mt-4 border-t border-white/10 pt-3">
                  {cert.credentialId && (
                    <p className="truncate font-mono text-[11px] text-slate-400">
                      ID: {cert.credentialId}
                    </p>
                  )}
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 transition hover:text-cyan-200"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal for Certificate Preview */}
      {selectedCert && selectedCert.imageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-4xl overflow-hidden p-4 sm:p-6"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {selectedCert.title}
                </h3>
                <p className="text-xs text-slate-300">
                  {selectedCert.issuer} &bull; {selectedCert.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:bg-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-hidden rounded-xl border border-cyan-400/20 bg-slate-950">
              <img
                src={selectedCert.imageUrl}
                alt={selectedCert.title}
                className="max-h-[72vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
