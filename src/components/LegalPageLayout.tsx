import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

interface LegalPageLayoutProps {
  title: string;
  subtitle?: string;
  metaInfo?: {
    effectiveDate?: string;
    showContact?: boolean;
  };
  children: React.ReactNode;
}

export const LegalPageLayout = ({ 
  title, 
  subtitle, 
  metaInfo,
  children 
}: LegalPageLayoutProps) => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-24 pb-12 md:pt-28 md:pb-16">
        <div className="max-w-3xl mx-auto px-6">
          {/* Header */}
          <header className="mb-6">
            <h1 className="font-display text-2xl md:text-3xl tracking-[0.06em] text-zinc-900">
              {title}
            </h1>
            {subtitle && (
              <p className="text-sm md:text-base text-zinc-500 mt-2">
                {subtitle}
              </p>
            )}
          </header>

          {/* Meta Box */}
          {metaInfo && (
            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 mt-6 mb-8">
              <div className="text-[14px] md:text-[15px] text-zinc-700 space-y-1">
                <p><span className="text-zinc-500">Správce:</span> ZFP ESTATE, s.r.o.</p>
                {metaInfo.showContact && (
                  <p><span className="text-zinc-500">Kontakt:</span> <a href="mailto:info@zfpestate.cz" className="underline decoration-zinc-300 hover:decoration-zinc-700 transition-colors">info@zfpestate.cz</a></p>
                )}
                {metaInfo.effectiveDate && (
                  <p><span className="text-zinc-500">Účinnost od:</span> {metaInfo.effectiveDate}</p>
                )}
              </div>
            </div>
          )}

          {/* Content */}
          <article className="legal-content text-[15px] md:text-[16px] leading-7 text-zinc-800">
            {children}
          </article>
        </div>
      </main>

      <Footer />

      <style>{`
        .legal-content h2 {
          font-family: var(--font-display);
          font-size: 1.125rem;
          line-height: 1.75rem;
          letter-spacing: 0.06em;
          color: rgb(24 24 27);
          margin-top: 2.5rem;
          margin-bottom: 0.5rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid rgb(228 228 231);
        }
        
        @media (min-width: 768px) {
          .legal-content h2 {
            font-size: 1.25rem;
            line-height: 1.75rem;
          }
        }
        
        .legal-content h3 {
          font-family: var(--font-display);
          font-size: 1rem;
          line-height: 1.5rem;
          letter-spacing: 0.04em;
          color: rgb(39 39 42);
          margin-top: 1.5rem;
          margin-bottom: 0.5rem;
        }
        
        .legal-content p {
          margin-top: 0.75rem;
          margin-bottom: 1rem;
        }
        
        .legal-content ul {
          list-style-type: disc;
          padding-left: 1.25rem;
          margin-top: 0.75rem;
          margin-bottom: 1rem;
        }
        
        .legal-content ul li {
          margin-top: 0.375rem;
          margin-bottom: 0.375rem;
        }
        
        .legal-content a {
          text-decoration: underline;
          text-decoration-color: rgb(212 212 216);
          transition: text-decoration-color 0.2s;
        }
        
        .legal-content a:hover {
          text-decoration-color: rgb(63 63 70);
        }
        
        .legal-content section {
          margin-bottom: 0.5rem;
        }
        
        .legal-content section:first-child h2 {
          margin-top: 0;
        }
        
        .legal-content hr {
          border: none;
          border-top: 1px solid rgb(228 228 231);
          margin: 2rem 0;
        }
        
        .legal-content strong {
          font-weight: 500;
          color: rgb(24 24 27);
        }
      `}</style>
    </div>
  );
};
