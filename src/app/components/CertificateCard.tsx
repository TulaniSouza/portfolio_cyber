interface CertificateProps {
  title: string;
  issuer: string;
  hours: string;
  date: string;
  description: string;
  skills: string[];
  link?: string; 
}

export default function CertificateCard({ title, issuer, hours, date, description, skills, link }: CertificateProps) {
  return (
    <article className="group relative bg-white/50 backdrop-blur-sm border border-zinc-200 p-6 rounded-xl hover:shadow-xl hover:shadow-red-500/5 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
      
      <div className="absolute top-0 left-0 w-1 h-0 bg-red-600 group-hover:h-full transition-all duration-500 rounded-l-xl" />

      <div>
        <header className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <h3 className="text-lg font-bold tracking-tight text-zinc-900 uppercase">
                {title}
              </h3>
            </div>
            <p className="text-sm font-mono text-zinc-500 uppercase tracking-wider">
              {issuer} // <time>{date}</time>
            </p>
          </div>
          <div className="flex items-center px-3 py-1 bg-zinc-900 text-white rounded-full">
            <span className="text-[10px] font-mono font-bold tracking-tighter">{hours}</span>
          </div>
        </header>

        <section className="mb-6">
          <p className="text-sm text-zinc-600 leading-relaxed font-sans italic border-l-2 border-zinc-100 pl-4">
            {description}
          </p>
        </section>

        <div className="flex flex-wrap gap-2 mb-6">
          {skills.map((skill, index) => (
            <span key={index} className="px-2 py-1 text-[10px] font-mono font-bold bg-zinc-50 text-zinc-500 border border-zinc-200 rounded uppercase">
              {skill}
            </span>
          ))}
        </div>
      </div>

      {link && (
        <footer className="mt-auto border-t border-zinc-100 pt-4">
          <a 
            href={link} 
            target="_blank" 
            className="text-[10px] font-mono font-black uppercase tracking-widest text-zinc-400 hover:text-red-600 transition-colors flex items-center gap-2"
          >
            [ + ] Ver Credencial
          </a>
          
        </footer>
      )}
    </article>
  );
}