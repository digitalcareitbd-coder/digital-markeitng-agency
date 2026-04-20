import { motion } from "motion/react";
import { ArrowRight, Globe, Zap, Search, Megaphone, Share2, BarChart3, Users, Check, Play } from "lucide-react";
import React from "react";

// Logo Component (Mimics the provided image exactly)
const LogoMark = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative flex items-center justify-center">
        {/* The Purple Megaphone */}
        <div className="w-12 h-12 bg-brand-purple rounded-2xl flex items-center justify-center glow-purple relative z-10 overflow-hidden">
          <Megaphone className="text-white fill-white -rotate-12" size={24} />
          {/* Lightning Bolts from Logo */}
          <Zap className="absolute top-1 right-1 text-brand-gold fill-brand-gold animate-pulse" size={10} />
          <Zap className="absolute bottom-2 left-1 text-brand-gold fill-brand-gold animate-pulse delay-75" size={8} />
        </div>
        {/* Target and Magnifying Glass conceptual elements */}
        <div className="absolute -right-4 -bottom-2 flex -space-x-2 z-20">
          <div className="w-7 h-7 bg-white rounded-full border-2 border-brand-navy flex items-center justify-center shadow-lg">
            <BarChart3 className="text-brand-purple" size={14} />
          </div>
          <div className="w-7 h-7 bg-slate-800 rounded-full border-2 border-brand-navy flex items-center justify-center shadow-lg">
            <Search className="text-brand-teal" size={14} />
          </div>
        </div>
      </div>
      <div className="flex flex-col ml-3 leading-tight">
        <span className="text-xl font-black tracking-tighter text-white uppercase flex items-center gap-1">
          DigitalCare<span className="text-brand-purple italic">IT</span>
        </span>
        <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em] -mt-1">Marketing Agency BD</span>
      </div>
    </div>
  );
};

// Navbar Component
const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 lg:px-12 flex justify-between items-center backdrop-blur-xl border-b border-white/5">
      <LogoMark />
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
        <a href="#services" className="hover:text-violet-400 transition-colors">Services</a>
        <a href="#process" className="hover:text-violet-400 transition-colors">Process</a>
        <a href="#pricing" className="hover:text-violet-400 transition-colors">Pricing</a>
        <a href="#stats" className="hover:text-violet-400 transition-colors">Results</a>
      </div>

      <button className="px-6 py-2.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm font-semibold hover:bg-violet-500/20 transition-all active:scale-95">
        Client Login
      </button>
    </nav>
  );
};

// Hero Section
const Hero = () => {
  return (
    <section className="relative min-h-[90vh] pt-32 pb-20 px-6 flex flex-col items-center justify-center overflow-hidden mesh-gradient">
      {/* UI Accents */}
      <div className="absolute top-1/2 left-12 w-[1px] h-24 bg-gradient-to-b from-transparent via-brand-teal/30 to-transparent hidden xl:block"></div>
      <div className="absolute top-1/2 right-12 w-[1px] h-24 bg-gradient-to-b from-transparent via-brand-amber/30 to-transparent hidden xl:block"></div>

      {/* Decorative Blur Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-900/30 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-violet-900/20 blur-[120px] rounded-full" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl text-center z-10"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-8">
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300">Top Rated Agency in Bangladesh</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-[64px] leading-[1.1] font-extrabold max-w-4xl mb-6 tracking-tight text-white">
          The <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-teal-400">#1 Digital Marketing Agency</span> That Delivers Real Results
        </h1>
        
        <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          We bridge the gap between complex digital ecosystems and your business growth. Specialized in data-driven SEO, high-ROI ads, and viral social media strategies.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="px-10 py-5 bg-violet-600 text-white rounded-xl font-bold text-lg glow-purple hover:bg-violet-500 transition-all transform hover:-translate-y-1 active:scale-95">
            Start Your Growth Journey
          </button>
          <button className="px-10 py-5 bg-slate-800/50 backdrop-blur-md border border-slate-700/50 text-white rounded-xl font-bold text-lg hover:bg-slate-800 transition-all active:scale-95">
            View Our Case Studies
          </button>
        </div>
      </motion.div>

      {/* Main Visual Representing the Logo Identity */}
      <div className="relative mt-16 lg:mt-24 w-full max-w-lg aspect-square lg:aspect-video flex items-center justify-center z-0">
        <div className="absolute inset-0 bg-brand-purple/20 blur-[100px] rounded-full" />
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="relative grid grid-cols-2 gap-4 lg:gap-8"
        >
          {/* Conceptual representation of the logo's elements */}
          <div className="glass p-8 rounded-[2.5rem] flex items-center justify-center glow-purple">
            <Megaphone className="text-brand-purple" size={64} />
          </div>
          <div className="glass p-8 rounded-[2.5rem] flex items-center justify-center border-brand-teal/30">
            <BarChart3 className="text-brand-teal" size={64} />
          </div>
          <div className="glass p-8 rounded-[2.5rem] flex items-center justify-center border-brand-gold/30">
            <Search className="text-brand-gold" size={64} />
          </div>
          <div className="glass p-8 rounded-[2.5rem] flex items-center justify-center border-brand-purple/30">
            <Users className="text-brand-purple" size={64} />
          </div>
        </motion.div>
      </div>

      {/* Floating UI Elements */}
      <motion.div 
        initial={{ opacity: 0, x: 50, rotate: 10 }}
        animate={{ opacity: 1, x: 0, rotate: 5 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="absolute bottom-10 right-10 hidden xl:block z-20"
      >
        <div className="glass p-6 rounded-3xl shadow-2xl backdrop-blur-2xl max-w-xs scale-90 origin-bottom-right">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-brand-teal/20 rounded-xl">
              <BarChart3 className="text-brand-teal" size={24} />
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">ROAS Achieved</p>
              <h3 className="text-2xl font-black text-white">12.4x</h3>
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "85%" }}
                transition={{ delay: 1.2, duration: 1.5 }}
                className="h-full bg-brand-teal" 
              />
            </div>
            <p className="text-[10px] text-slate-500 font-medium">85% increase since last month</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

// Trust Bar & Stats Integrated Section
const TrustAndStats = () => {
  const logos = [
    "TechNext", "ShopUp", "Pathao", "Daraz", "Bikroy"
  ];

  const stats = [
    { label: "Success Stories", value: "500+", color: "from-indigo-400 to-violet-400" },
    { label: "Ad Spend Managed", value: "$4M+", color: "from-violet-400 to-teal-400" },
    { label: "Client Retention", value: "98%", color: "from-teal-400 to-indigo-400" },
  ];

  return (
    <section className="px-6 py-12 relative z-10 max-w-[1024px] mx-auto">
      <div className="glass backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between shadow-2xl gap-12">
        
        {/* Stats Section */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-8 lg:gap-12 lg:pr-12 lg:border-r border-white/10">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center lg:text-left">
              <div className={`text-4xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.value}
              </div>
              <div className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Trust Bar / Logo Stream */}
        <div className="flex-1 flex flex-wrap justify-center lg:justify-around items-center gap-8 lg:pl-12 overflow-hidden">
          {logos.map((logo, idx) => (
            <div key={idx} className="grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
              <span className="text-xl font-bold italic tracking-tighter text-slate-400 hover:text-white">{logo}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Service Cards Section
const Services = () => {
  const services = [
    {
      title: "Search Engine Optimization",
      desc: "Dominate Google search results and drive organic traffic that actually converts.",
      icon: <Search className="text-brand-purple" size={32} />,
      color: "purple"
    },
    {
      title: "Social Media Marketing",
      desc: "Engage your audience where they live. We build communities, not just follower counts.",
      icon: <Users className="text-brand-teal" size={32} />,
      color: "teal"
    },
    {
      title: "Paid Advertising (PPC)",
      desc: "High-performance ads on FB, Google, and IG that maximize every dollar spent.",
      icon: <Megaphone className="text-brand-gold" size={32} />,
      color: "gold"
    }
  ];

  return (
    <section id="services" className="py-24 px-6 relative overflow-hidden bg-brand-navy">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-6 tracking-tight">Our Core Prowess</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            We don't offer generic packages. We build custom growth engines designed to crush your specific goals.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="group glass-dark p-8 rounded-[2rem] relative overflow-hidden transition-all hover:bg-white/10 border border-white/10"
            >
              <div className="p-4 bg-white/5 rounded-2xl w-fit mb-8 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-slate-400 mb-8 leading-relaxed">
                {service.desc}
              </p>
              <div className="flex items-center gap-2 text-brand-purple font-bold group-hover:gap-4 transition-all">
                Learn More <ArrowRight size={20} />
              </div>
              
              {/* Decorative Gradient Background on Hover */}
              <div className={`absolute -bottom-20 -right-20 w-40 h-40 bg-brand-purple/20 blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Process Section
const Process = () => {
  const steps = [
    { title: "Discovery", desc: "We deep dive into your business, competitors, and goals." },
    { title: "Strategy", desc: "Building a data-driven roadmap to your success." },
    { title: "Execution", desc: "Launch and optimize high-intensity campaigns." },
    { title: "Scaling", desc: "Maximize what works to 10x your growth." }
  ];

  return (
    <section id="process" className="py-24 px-6 bg-[#020617]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-6">Our 4-Step Process</h2>
          <p className="text-slate-400">Total transparency from audit to exponential growth.</p>
        </div>

        <div className="relative mt-20">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-slate-800 hidden lg:block -translate-y-1/2" />
          
          <div className="grid lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="text-center lg:text-left">
                <div className="w-16 h-16 bg-brand-purple rounded-2xl flex items-center justify-center text-white font-black text-2xl mx-auto lg:mx-0 mb-6 glow-purple border-4 border-[#020617] relative">
                  {idx + 1}
                  <div className="absolute -inset-2 bg-brand-purple/20 blur-xl rounded-full -z-10" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Pricing Section
const Pricing = () => {
  const plans = [
    { name: "Starter", price: "9,999", features: ["1 Social Channel", "Basic SEO", "Monthly Report", "Email Support"], highlighted: false },
    { name: "Growth", price: "24,999", features: ["3 Social Channels", "Advanced SEO", "Google Ads Management", "Strategy Calls", "Priority Support"], highlighted: true },
    { name: "Professional", price: "49,999", features: ["Full Omnichannel", "E-commerce SEO", "Custom Content", "Lead Gen Funnels", "Dedicated Manager"], highlighted: false }
  ];

  return (
    <section id="pricing" className="py-24 px-6 bg-brand-navy">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-6">Transparent Pricing</h2>
          <p className="text-slate-400">Fixed rates. High performance. No hidden fees.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-center">
          {plans.map((plan, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: plan.highlighted ? 1.05 : 1.02 }}
              className={`p-10 rounded-[2.5rem] relative flex flex-col ${
                plan.highlighted 
                ? "bg-brand-purple/10 border-2 border-brand-purple/50 lg:py-16 shadow-[0_0_50px_rgba(124,58,237,0.2)]" 
                : "glass-dark border border-white/10"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-purple text-white px-6 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-xl font-bold text-slate-300 mb-2 uppercase tracking-widest">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-sm font-bold text-slate-400">৳</span>
                <h4 className="text-5xl font-black text-white">{plan.price}</h4>
                <span className="text-sm font-bold text-slate-500 italic">/month</span>
              </div>

              <ul className="space-y-4 mb-10">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300 text-sm">
                    <Check className="text-brand-teal" size={18} />
                    {f}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all ${
                plan.highlighted 
                ? "bg-brand-purple text-white glow-purple" 
                : "bg-white/5 text-white hover:bg-white/10 active:scale-95"
              }`}>
                Choose {plan.name}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Footer Section
const Footer = () => {
  return (
    <footer className="bg-[#020617] pt-24 pb-12 border-t border-white/5 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-brand-purple rounded-lg flex items-center justify-center glow-purple">
                <Zap className="text-white fill-white" size={20} />
              </div>
              <span className="text-2xl font-black text-white tracking-tighter">DigitalCare<span className="text-brand-purple italic">IT</span></span>
            </div>
            <p className="text-slate-400 max-w-md mb-8 leading-relaxed">
              We are a results-obsessed Digital Marketing Agency in Bangladesh. We don't just run ads; we engineer business growth through precision SEO, social media mastery, and conversion-focused design.
            </p>
            <div className="flex gap-4">
              {[Share2, Users, BarChart3, Globe].map((Icon, i) => (
                <div key={i} className="w-12 h-12 glass border border-white/10 rounded-2xl flex items-center justify-center text-slate-400 hover:text-brand-purple cursor-pointer transition-colors">
                  <Icon size={20} />
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4 text-slate-400 text-sm font-medium">
              <li><a href="#" className="hover:text-brand-purple">Portfolio</a></li>
              <li><a href="#" className="hover:text-brand-purple">Case Studies</a></li>
              <li><a href="#" className="hover:text-brand-purple">Blog</a></li>
              <li><a href="#" className="hover:text-brand-purple">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">SEO Tags</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
              Best SEO Agency in Bangladesh, Facebook Ads Specialist BD, Digital Marketing Expert Dhaka, Professional SMM Services Bangladesh, Growth Marketing Agency, Website Audit Bangladesh, ROI Focused Marketing.
            </p>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:row items-center justify-between gap-6 text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">
          <p>© 2026 DIGITALCARE IT BANGLADESH. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Industries Section
const Industries = () => {
  const industries = [
    { name: "E-Commerce", icon: <Zap size={24} /> },
    { name: "Real Estate", icon: <Globe size={24} /> },
    { name: "SaaS", icon: <Users size={24} /> },
    { name: "Healthcare", icon: <Search size={24} /> },
    { name: "B2B Services", icon: <Megaphone size={24} /> },
    { name: "Education", icon: <BarChart3 size={24} /> },
  ];

  return (
    <section className="py-24 px-6 bg-brand-navy relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-center text-slate-500 font-bold uppercase tracking-[0.2em] mb-12 text-sm">Industries We Dominate</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {industries.map((item, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -5, scale: 1.05 }}
              className="glass p-6 rounded-2xl flex flex-col items-center justify-center gap-4 hover:border-brand-purple/50 transition-colors group cursor-default"
            >
              <div className="text-slate-500 group-hover:text-brand-purple transition-colors">
                {item.icon}
              </div>
              <span className="text-xs font-bold text-slate-400 group-hover:text-white transition-colors">{item.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function LandingPage() {
  return (
    <div className="font-sans antialiased text-slate-200 bg-brand-navy selection:bg-violet-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <TrustAndStats />
        <Industries />
        <Services />
        <Process />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
