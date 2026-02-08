'use client';

export function AboutSection() {
  return (
    <section id="about" className="relative w-full py-20 bg-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 left-10 w-72 h-72 bg-[#37322f]/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#37322f]/5 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-[#37322f]/5 rounded-full blur-3xl animate-float-slow" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(#37322f 1px, transparent 1px), linear-gradient(90deg, #37322f 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="relative max-w-[1060px] mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-5xl md:text-6xl font-serif text-[#37322f] leading-tight text-balance">
            About Me
          </h1>
          <p className="text-lg text-[#37322f]/70 leading-relaxed">
            I am a Computer Science student focused on the governance of advanced artificial intelligence systems particularly how AI capabilities, compute infrastructure, and deployment choices shape national security and geopolitical competition.
          </p>
          <p className="text-lg text-[#37322f]/70 leading-relaxed">
            My technical background includes building and deploying AI systems such as LLM powered agents, an AI-assisted browser, and deep learning models for tasks including sign-language translation and financial analysis. Working on these systems has shaped how I think about policy: many of the most urgent AI risks are not failures of algorithms, but failures of institutions, incentives, and enforcement.
          </p>
          <p className="text-lg text-[#37322f]/70 leading-relaxed">
            Alongside my technical work, I co-founded two student-led initiatives focused on AI policy. Through the AI Integrity Foundation (AIF) and the Student AI Policy Think Tank, I have helped publish policy oriented writing, facilitated discussions on AI safety and compute governance, and worked to translate student perspectives into analysis relevant to researchers, NGOs, and policy adjacent audiences.
          </p>
          <p className="text-lg text-[#37322f]/70 leading-relaxed">
            My policy interests align closely with frontier AI governance: compute and chip governance, AI safety and evaluations, agentic systems, and U.S. China strategic competition in AI. I am especially interested in operational policy mechanisms how governments can monitor, verify, and enforce rules around powerful AI systems without undermining innovation or security.
          </p>
          <p className="text-lg text-[#37322f]/70 leading-relaxed">
            My long-term goal is to contribute to AI policy and national security work that helps governments and institutions navigate the transition to more capable AI systems responsibly.
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(20px, -20px) scale(1.05);
          }
          66% {
            transform: translate(-15px, 15px) scale(0.95);
          }
        }

        .animate-float {
          animation: float 8s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float 10s ease-in-out infinite;
          animation-delay: 2s;
        }

        .animate-float-slow {
          animation: float 12s ease-in-out infinite;
          animation-delay: 4s;
        }
      `}</style>
    </section>
  )
}
