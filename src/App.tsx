import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, 
  Play, 
  CheckCircle2, 
  MessageCircle, 
  ArrowRight, 
  Instagram, 
  Video, 
  Users, 
  TrendingUp, 
  Calendar,
  X,
  Plus,
  Minus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-4 glass">
    <div className="text-xl font-bold tracking-tighter italic font-serif">CALEBE NUNES</div>
    <a 
      href="https://www.instagram.com/ocalebenunes/" 
      target="_blank" 
      rel="noopener noreferrer"
      className="text-white/70 hover:text-white transition-colors"
    >
      <Instagram size={20} />
    </a>
  </nav>
);

const SectionTitle = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-12 text-center">
    <h2 className="text-3xl md:text-5xl font-serif mb-4 tracking-tight">{title}</h2>
    {subtitle && <p className="text-white/50 max-w-xl mx-auto">{subtitle}</p>}
  </div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10 py-6">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left"
      >
        <span className="text-lg font-medium">{question}</span>
        {isOpen ? <Minus size={20} className="text-white/40" /> : <Plus size={20} className="text-white/40" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pt-4 text-white/60 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    especialidade: '',
    cidade: '',
    faturamento: '',
    objetivo: ''
  });

  const handleNext = () => setStep(s => s + 1);
  
  const finishFunnel = () => {
    const message = `Olá Calebe! Vi sua landing page e gostaria de agendar uma consultoria estratégica.
    
Minhas informações:
- Especialidade: ${formData.especialidade}
- Cidade: ${formData.cidade}
- Faturamento Mensal: ${formData.faturamento}
- Objetivo Principal: ${formData.objetivo}`;
    
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/5511999999999?text=${encoded}`, '_blank');
    setShowModal(false);
    setStep(0);
  };

  const steps = [
    {
      question: "Qual sua especialidade médica?",
      field: "especialidade",
      options: ["Dermatologia", "Cirurgia Plástica", "Estética Avançada", "Ginecologia", "Outros"]
    },
    {
      question: "Em qual cidade você atua?",
      field: "cidade",
      placeholder: "Ex: São Paulo - SP"
    },
    {
      question: "Qual seu faturamento mensal atual?",
      field: "faturamento",
      options: ["Até R$ 30k", "R$ 30k - R$ 100k", "R$ 100k - R$ 300k", "Acima de R$ 300k"]
    },
    {
      question: "Qual seu principal objetivo hoje?",
      field: "objetivo",
      options: ["Atrair pacientes particulares", "Aumentar autoridade", "Lotar a agenda", "Escalar a clínica"]
    }
  ];

  return (
    <div className="min-h-screen selection:bg-white selection:text-black">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 rounded-full border border-white/10 text-[10px] uppercase tracking-[0.2em] mb-6 text-white/60">
              Marketing Médico de Alto Padrão
            </span>
            <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-[1.1] tracking-tight text-gradient">
              Transforme visualizações em pacientes particulares.
            </h1>
            <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed">
              Estratégia de vídeo marketing para médicos que buscam autoridade inquestionável e agenda cheia de pacientes qualificados.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={() => setShowModal(true)}
                className="w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold rounded-full flex items-center justify-center gap-2 hover:bg-white/90 transition-all active:scale-95"
              >
                Quero atrair pacientes qualificados
                <ArrowRight size={18} />
              </button>
              <p className="text-xs text-white/40 flex items-center gap-2">
                <CheckCircle2 size={14} className="text-white/60" />
                Vagas limitadas por especialidade
              </p>
            </div>
          </motion.div>
        </div>

        {/* Floating elements for visual interest */}
        <div className="mt-20 relative max-w-5xl mx-auto aspect-video rounded-2xl overflow-hidden glass group">
          <img 
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=2070" 
            alt="Medical Professional" 
            className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full glass flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <Play fill="white" size={32} className="ml-1" />
            </div>
          </div>
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
            <div className="glass px-4 py-2 rounded-lg text-xs">
              <p className="text-white/40 mb-1">Case de Sucesso</p>
              <p className="font-medium">Dr. Ricardo - Cirurgia Plástica</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-serif">+127%</p>
              <p className="text-[10px] text-white/40 uppercase tracking-widest">Aumento em leads</p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 px-6 border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-[10px] uppercase tracking-[0.3em] text-white/30 mb-12">Confiam na nossa estratégia</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-40 grayscale">
            <div className="flex items-center justify-center font-serif text-xl italic">CLÍNICA VITA</div>
            <div className="flex items-center justify-center font-serif text-xl italic">DR. DERMA</div>
            <div className="flex items-center justify-center font-serif text-xl italic">ESTÉTICA LUX</div>
            <div className="flex items-center justify-center font-serif text-xl italic">HOSPITAL SÃO JOSÉ</div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-5xl mx-auto">
          <SectionTitle 
            title="O Caminho para a Autoridade" 
            subtitle="Não é sobre postar vídeos. É sobre construir um funil de conteúdo que converte estranhos em pacientes."
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Video className="text-white" />,
                title: "Produção Premium",
                desc: "Vídeos com estética de cinema que elevam instantaneamente o seu valor percebido."
              },
              {
                icon: <TrendingUp className="text-white" />,
                title: "Estratégia de Tráfego",
                desc: "Seus vídeos entregues diretamente para quem tem o poder aquisitivo e a dor que você resolve."
              },
              {
                icon: <Calendar className="text-white" />,
                title: "Agenda Cheia",
                desc: "Um fluxo constante de leads qualificados chegando no seu WhatsApp todos os dias."
              }
            ].map((item, i) => (
              <div key={i} className="p-8 rounded-3xl glass hover:bg-white/[0.05] transition-colors">
                <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-medium mb-4">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transformation Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-serif mb-6 leading-tight">O fim do marketing que só gera "likes"</h2>
              <p className="text-white/60 mb-8 leading-relaxed">
                Muitos médicos têm milhares de seguidores, mas continuam dependentes de convênios. Nossa estratégia foca no que importa: **pacientes particulares**.
              </p>
              <ul className="space-y-4">
                {[
                  "Conteúdo que quebra objeções antes da consulta",
                  "Posicionamento de autoridade máxima no nicho",
                  "Filtro de leads para evitar curiosos no WhatsApp",
                  "Escalabilidade real para sua clínica"
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-white/80">
                    <CheckCircle2 size={18} className="text-white/40 mt-0.5 shrink-0" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-square rounded-3xl overflow-hidden glass">
               <div className="absolute inset-0 grid grid-cols-2">
                 <div className="border-r border-white/10 flex flex-col items-center justify-center p-6 text-center">
                   <p className="text-[10px] uppercase tracking-widest text-white/40 mb-4">Antes</p>
                   <div className="w-full h-1 bg-white/10 rounded-full mb-2" />
                   <div className="w-2/3 h-1 bg-white/10 rounded-full mb-8" />
                   <p className="text-xs text-white/30 italic">"Muitas visualizações, nenhum agendamento."</p>
                 </div>
                 <div className="flex flex-col items-center justify-center p-6 text-center bg-white/[0.03]">
                   <p className="text-[10px] uppercase tracking-widest text-white/40 mb-4">Depois</p>
                   <div className="w-full h-1 bg-white rounded-full mb-2" />
                   <div className="w-full h-1 bg-white rounded-full mb-2" />
                   <div className="w-full h-1 bg-white rounded-full mb-8" />
                   <p className="text-xs font-medium">Agenda lotada de pacientes particulares.</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-6 bg-white/[0.01]">
        <div className="max-w-3xl mx-auto">
          <SectionTitle title="Dúvidas Frequentes" />
          <div className="space-y-2">
            <FAQItem 
              question="Eu não tenho tempo para gravar, como funciona?" 
              answer="Nossa equipe cuida de tudo. Desde o roteiro validado até a direção de cena. Você só precisa de 4 horas por mês para produzir conteúdo para 30 dias." 
            />
            <FAQItem 
              question="Preciso de equipamentos caros?" 
              answer="Não. Nós levamos toda a estrutura de cinema até sua clínica ou estúdio. Você só precisa do seu conhecimento médico." 
            />
            <FAQItem 
              question="Em quanto tempo vejo resultados?" 
              answer="Os primeiros leads qualificados costumam chegar nos primeiros 15-20 dias após o início do tráfego pago nos vídeos." 
            />
            <FAQItem 
              question="Vocês atendem qualquer especialidade?" 
              answer="Focamos em especialidades com alto ticket e busca por procedimentos particulares (Dermato, Plástica, Estética, etc)." 
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-white/[0.02] -skew-y-3 translate-y-20" />
        <div className="max-w-3xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif mb-8 tracking-tight">Pronto para elevar o nível do seu marketing?</h2>
          <p className="text-white/50 mb-12 text-lg">Selecionei apenas 2 novas vagas para este mês para garantir a qualidade da entrega.</p>
          <button 
            onClick={() => setShowModal(true)}
            className="px-10 py-5 bg-white text-black font-bold rounded-full text-lg hover:scale-105 transition-transform active:scale-95 shadow-2xl shadow-white/10"
          >
            Aplicar para Consultoria Estratégica
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center">
        <p className="text-white/20 text-[10px] uppercase tracking-[0.4em]">© 2024 Calebe Nunes. Todos os direitos reservados.</p>
      </footer>

      {/* Funnel Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass rounded-3xl p-8 overflow-hidden"
            >
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-6 right-6 text-white/40 hover:text-white"
              >
                <X size={20} />
              </button>

              <div className="mb-8">
                <div className="flex gap-1 mb-4">
                  {steps.map((_, i) => (
                    <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i <= step ? 'bg-white' : 'bg-white/10'}`} />
                  ))}
                </div>
                <p className="text-[10px] uppercase tracking-widest text-white/40">Passo {step + 1} de {steps.length}</p>
              </div>

              <h3 className="text-2xl font-serif mb-8">{steps[step].question}</h3>

              <div className="space-y-3">
                {steps[step].options ? (
                  steps[step].options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setFormData({ ...formData, [steps[step].field]: opt });
                        if (step < steps.length - 1) handleNext();
                        else finishFunnel();
                      }}
                      className="w-full p-4 rounded-xl border border-white/10 text-left hover:bg-white hover:text-black transition-all flex justify-between items-center group"
                    >
                      {opt}
                      <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))
                ) : (
                  <div className="space-y-4">
                    <input 
                      autoFocus
                      type="text"
                      placeholder={steps[step].placeholder}
                      className="w-full p-4 rounded-xl bg-white/5 border border-white/10 focus:border-white outline-none transition-colors"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && (e.target as HTMLInputElement).value) {
                          setFormData({ ...formData, [steps[step].field]: (e.target as HTMLInputElement).value });
                          handleNext();
                        }
                      }}
                    />
                    <button 
                      onClick={() => {
                        const val = (document.querySelector('input') as HTMLInputElement).value;
                        if (val) {
                          setFormData({ ...formData, [steps[step].field]: val });
                          handleNext();
                        }
                      }}
                      className="w-full p-4 bg-white text-black font-bold rounded-xl"
                    >
                      Continuar
                    </button>
                  </div>
                )}
              </div>

              {step > 0 && (
                <button 
                  onClick={() => setStep(s => s - 1)}
                  className="mt-6 text-xs text-white/40 hover:text-white"
                >
                  Voltar
                </button>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
