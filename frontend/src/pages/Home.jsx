import { Link } from 'react-router-dom';
import { ShieldHalf, Bot, Users, Lock, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <header className="px-4 md:px-8 max-w-7xl mx-auto flex flex-col justify-center items-center py-24 mb-16 rounded-3xl mt-6 relative overflow-hidden bg-gray-900 group">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1633363961301-4f100a78e92d?q=80&w=2000&auto=format&fit=crop" 
            alt="Infrastructure" 
            className="w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/90"></div>
        </div>
        
        <div className="z-10 flex flex-col items-center text-center max-w-3xl animate-fade-in">
          <ShieldHalf className="w-20 h-20 text-primary mb-6 drop-shadow-lg" />
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 drop-shadow-md leading-tight">
            TenderGuard AI <span className="block text-primary mt-2">Transparent Infrastructure Tendering</span>
          </h2>
         
          <div className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto">
            <Link to="/register" className="btn bg-primary border-2 border-primary text-white hover:bg-secondary hover:text-white px-8 py-3 text-lg rounded-full">
              Get Started <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link to="/public-portal" className="btn bg-white/10 backdrop-blur-sm border-2 border-white/50 text-white hover:bg-white hover:text-black px-8 py-3 text-lg rounded-full">
              View Public Portal
            </Link>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16" id="features">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Why TenderGuard?</h2>
          <div className="h-1 w-20 bg-primary mx-auto mt-4 rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Card 1 */}
          <div className="card text-center group hover:-translate-y-2 transition-transform duration-300">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-700 text-blue-400 mb-6 border border-slate-600 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
              <Bot className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">AI Risk Scoring</h3>
            <p className="text-slate-300 leading-relaxed">
              Simulated evaluation of bids based on price deviation, historical delays, and budget mismatches.
            </p>
          </div>
          
          {/* Card 2 */}
          <div className="card text-center group hover:-translate-y-2 transition-transform duration-300">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-800 text-accent mb-6 border border-gray-700 group-hover:scale-110 group-hover:bg-accent group-hover:text-black transition-all duration-300">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Cartel Detection</h3>
            <p className="text-slate-300 leading-relaxed">
              Automatically flag suspiciously similar bids and coordinated submission timings to prevent price fixing.
            </p>
          </div>
          
          {/* Card 3 */}
          <div className="card text-center group hover:-translate-y-2 transition-transform duration-300">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-700 text-blue-400 mb-6 border border-slate-600 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
              <Lock className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Document Verification</h3>
            <p className="text-slate-300 leading-relaxed">
              Detect fake or reused documents with simulated filename and metadata anomaly detection.
            </p>
          </div>
        </div>
      </section>

      {/* How it works Section */}
      <section className="bg-gray-900 py-20 mt-8 relative border-t border-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">How It Works</h2>
            <div className="h-1 w-20 bg-primary mx-auto mt-4 rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto relative">
            <div className="hidden md:block absolute top-[45%] left-[10%] right-[10%] h-0.5 bg-gray-800 z-0"></div>
            
            {[
              { num: '01', title: 'Post', desc: 'Admin Posts Tender', sub: 'Detailed requirements and budgets set up transparently.', color: 'bg-gray-800 text-green-400 border-gray-700' },
              { num: '02', title: 'Bid', desc: 'Contractors Bid', sub: 'Registered contractors submit automated, secure proposals.', color: 'bg-gray-800 text-primary border-gray-700' },
              { num: '03', title: 'Analyze', desc: 'AI Analysis', sub: 'Algorithms scan for risks, cartel behavior, and document fraud.', color: 'bg-gray-800 text-accent border-gray-700', isHighlight: true },
              { num: '04', title: 'Award', desc: 'Ranked Awarding', sub: 'Lowest justified and lowest risk bid wins the contract.', color: 'bg-gray-800 text-gray-300 border-gray-700' },
            ].map((step, idx) => (
              <div key={idx} className={`card relative z-10 p-8 ${step.isHighlight ? 'ring-2 ring-amber-400' : ''}`}>
                <div className="absolute top-4 right-4 text-slate-700 font-extrabold text-4xl">{step.num}</div>
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-6 border ${step.color}`}>
                  {step.title}
                </div>
                <h4 className="text-lg font-bold text-white mb-2 relative z-10">{step.desc}</h4>
                <p className="text-sm text-gray-300 relative z-10">
                  {step.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
