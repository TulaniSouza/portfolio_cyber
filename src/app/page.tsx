import CertificateCard from "./components/CertificateCard";

export default function Home() {
  return (
    <div className="min-h-screen selection:bg-red-100">
      <main className="max-w-6xl mx-auto py-24 px-6 md:px-12">
        
        <header className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <p className="text-red-600 font-mono text-sm font-bold mb-2 tracking-widest uppercase">
              // Blue Team & Security Operations | Red Team Portfolio
            </p>
            <h1 className="text-6xl font-black tracking-tighter text-zinc-900 mb-6 uppercase">
              Tulani<br/>Souza
            </h1>
            <p className="text-xl text-zinc-600 leading-relaxed font-light">
              <span className="font-bold text-zinc-900 uppercase">Analista de Cibersegurança</span> com background em Gestão de TI. 
              Analista Jr em <span className="text-zinc-900 underline decoration-red-500 underline-offset-4">Análise de Redes | Hardening | Red Team</span> de sistemas.
            </p>
          </div>
          <div className="flex flex-col border-t-4 border-zinc-900 pt-4 w-full md:w-auto">
            <span className="text-4xl font-black text-zinc-900">SOC-N1</span>
            <span className="text-[10px] font-mono uppercase text-zinc-400 tracking-tighter">Ready for Incident Response</span>
            <img src="/favicon.ico" alt="" className="absolute -top-1 w-48 h-48 opacity-10 pointer-events-none z-20"/>          </div>
        </header>

        <section className="mb-24">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-400">Simulações de Adversário (Labs Riachuelo/DIO)</h2>
            <div className="h-[1px] flex-grow bg-zinc-200" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="p-6 border border-zinc-200 bg-white rounded-xl hover:border-red-500 transition-colors">
              <h3 className="font-bold text-zinc-900 mb-2 font-mono uppercase tracking-tighter text-lg">// Ransomware Analysis Lab</h3>
              <p className="text-sm text-zinc-600 mb-4 font-sans leading-relaxed">
                Estudo prático de criptografia simétrica para entender o ciclo de vida de um Ransomware e implementar processos de 
                <span className="font-bold text-zinc-800"> recuperação de desastres (Disaster Recovery).</span>
              </p>
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold bg-zinc-100 px-2 py-1 rounded">Python Defense</span>
                <span className="text-[10px] font-bold bg-zinc-100 px-2 py-1 rounded">Blue Team Lab</span>
              </div>
            </article>

            <article className="p-6 border border-zinc-200 bg-white rounded-xl hover:border-red-500 transition-colors">
              <h3 className="font-bold text-zinc-900 mb-2 font-mono uppercase tracking-tighter text-lg">// Endpoint Surveillance</h3>
              <p className="text-sm text-zinc-600 mb-4 font-sans leading-relaxed">
                Simulação de Keyloggers para análise de exfiltração de dados e configuração de 
                <span className="font-bold text-zinc-800"> políticas de monitoramento de periféricos e DLP.</span>
              </p>
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold bg-zinc-100 px-2 py-1 rounded">DLP Analysis</span>
                <span className="text-[10px] font-bold bg-zinc-100 px-2 py-1 rounded">Endpoint Security</span>
              </div>
            </article>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-400">Formação & Credenciais</h2>
            <div className="h-[1px] flex-grow bg-zinc-200" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CertificateCard 
              title="Bootcamp Riachuelo Cibersegurança"
              issuer="Riachuelo X Dio.me"
              hours="40H"
              date="2026"
              description="Estudos sobre Linux, CHMOD, Redes de computadores, Defesa e Ataque cibernético."
              skills={["Linux", "Malware", "Keylogge"]}
              link="/certificados/CiberRiachueloDio.png" aria-label="Ver Certificado de Infraestrutura de Redes"
            />

            <CertificateCard 
              title="Formação CyberSec"
              issuer="Inst. Precisa Ser x Kensei"
              hours="150H"
              date="2026"
              description="(125h técnicas + 25h Soft-Skills). Abrange fundamentos de redes, mindset ofensivo, defesa com Wazuh/Suricata e pentest final com relatório técnico"
              skills={["Blue Team", "Wazuh", "NIST", "Compliance"]}
              link="/certificados/cybersec.png" aria-label="Ver Certificado de Formação CyberSec"
            />
            
            <CertificateCard 
              title="Ethical Hacking"
              issuer="Módulo 3 — Kensei CyberSec"
              hours="55H"
              date="2026"
              description="Testes de intrusão éticos utilizando técnicas de reconhecimento, exploração web, pós-exploração e evasão em ambiente controlado, com ferramentas como
              Burp Suite, Metasploit e frameworks de C2. Finalizou a formação com um pentest autorizado em ambiente simulado, entregando
              relatório executivo e técnico, consolidando competências essenciais para atuar na área de segurança cibernética."
              skills={["Pentest Ético", "Metasploit", "Burp Suite"]}
              link="/certificados/modulo3.png" aria-label="Ver Certificado de Ethical Hacking"
            />

            <CertificateCard 
              title="Defesa e Monitoramento"
              issuer="Módulo 2 — Kensei CyberSec"
              hours="46.5H"
              date="2025"
              description="monitoramento por meio de estratégias de hardening, segmentação,
              análise de vulnerabilidades, uso de ferramentas como Wazuh, Suricata, Snort, Trivy e OpenVAS, além de aplicar metodologias de resposta
              a incidentes segundo o NIST."
              skills={["SOC Analyst", "CVSS", "IDS/IPS"]}
              link="/certificados/modulo2.png" aria-label="Ver Certificado de Defesa e Monitoramento"
            />

            <CertificateCard 
              title="Infraestrutura de Redes"
              issuer="Módulo 1 — Kensei CyberSec"
              hours="48.5H"
              date="2025"
              description="Sólida base em protocolos TCP/UDP, endereçamento IP, Wireshark e análise de pacotes. base técnica essencial de redes e infraestrutura, compreendendo o mindset ofensivo
              e os modelos modernos de ataque."
              skills={["Networking", "Nmap", "Wireshark"]}
              link="/certificados/modulo1.png" aria-label="Ver Certificado de Infraestrutura de Redes"
            />
          </div>
        </section>

        <footer className="mt-32 pt-8 border-t border-zinc-200 flex flex-col md:flex-row justify-between items-center gap-4">
  <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest text-center">
    Background em Gestão de TI & FullStack como diferencial analítico // 2026
  </p>
  
  <div className="flex gap-4">
    <span className="text-[10px] font-mono text-green-600 animate-pulse font-bold tracking-widest">
      ● ANALYST STATUS: ACTIVE
    </span>
  </div>

  <nav className="flex justify-end gap-4 text-[10px] font-mono uppercase tracking-widest text-zinc-400">
    <a 
      href="https://www.linkedin.com/in/tulani-souza" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="hover:text-red-600 transition-colors"
    > 
      [Linkedin]
    </a>
    <a 
      href="https://github.com/tulanisouza" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="hover:text-red-600 transition-colors"
    >
      [Github]
    </a>
  </nav>
</footer>
      </main>
    </div>
  );
}