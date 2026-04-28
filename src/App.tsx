import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, DollarSign, Clock, CreditCard, ChevronRight, Menu, X } from "lucide-react";
import ApplyPage from "@/components/ApplyPage";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground overflow-x-hidden">
      <AnimatePresence>
        {applyOpen && <ApplyPage onClose={() => setApplyOpen(false)} />}
      </AnimatePresence>
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/90 backdrop-blur-md border-b border-border/40">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-black tracking-tighter uppercase flex items-center gap-2">
            <div className="w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center font-bold">E</div>
            <span>EzCash <span className="text-muted-foreground">For Business</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#how-it-works" className="hover:text-primary transition-colors">How It Works</a>
            <a href="#terms" className="hover:text-primary transition-colors">Terms</a>
            <a href="#alternatives" className="hover:text-primary transition-colors">Alternatives</a>
            <Button className="rounded-none font-bold uppercase tracking-wide border-2 border-transparent hover:border-primary hover:bg-transparent hover:text-primary transition-all" onClick={() => setApplyOpen(true)}>
              Apply Now
            </Button>
          </div>

          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-0 w-full bg-background border-b z-40 p-6 flex flex-col gap-4 md:hidden shadow-xl"
          >
            <a href="#how-it-works" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold py-2 border-b">How It Works</a>
            <a href="#terms" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold py-2 border-b">Terms</a>
            <a href="#alternatives" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold py-2 border-b">Alternatives</a>
            <Button className="rounded-none w-full mt-4 h-12 text-lg" onClick={() => { setIsMenuOpen(false); setApplyOpen(true); }}>Apply Now</Button>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 px-6 overflow-hidden">
          {/* Decorative Background Element */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10" />
          
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary font-bold text-sm tracking-widest uppercase mb-6 border border-primary/20">
                Fast Business Funding
              </div>
              <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8 uppercase">
                Capital<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-600">
                  On Demand.
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-lg leading-relaxed">
                Fast short-term funding in exchange for a share of future credit card sales. Keep your business moving forward.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="h-16 px-8 rounded-none text-lg font-bold uppercase tracking-wider bg-foreground text-background hover:bg-primary hover:text-primary-foreground group transition-all" onClick={() => setApplyOpen(true)}>
                  Get Funded Today
                  <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
                </Button>
                <div className="flex items-center gap-3 px-4 py-2 border border-border">
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                  <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Same Day Approval</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4 -z-10" />
              <img 
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1000" 
                alt="Business owner" 
                className="w-full h-[600px] object-cover grayscale contrast-125"
              />
              
              {/* Floating Stat Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-8 -left-8 bg-background border border-border p-6 shadow-2xl max-w-[280px]"
              >
                <div className="text-4xl font-black mb-1">$900k</div>
                <div className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Maximum Advance</div>
                <div className="w-full h-1 bg-primary mt-4" />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Value Props */}
        <section id="how-it-works" className="py-24 bg-secondary text-secondary-foreground">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-x-12 gap-y-16">
              {[
                {
                  icon: <Clock className="w-8 h-8 text-primary" />,
                  title: "Same Day Funding",
                  desc: "Receive your cash in as little as 24 hours. Our average funding time is just 1-3 days."
                },
                {
                  icon: <CheckCircle2 className="w-8 h-8 text-primary" />,
                  title: "Bad Credit Accepted",
                  desc: "Requirements are based on strong credit card sales, making it easier to qualify even with poor credit."
                },
                {
                  icon: <CreditCard className="w-8 h-8 text-primary" />,
                  title: "No Hard Credit Check",
                  desc: "Only a soft credit pull is conducted when you apply to ensure your credit score remains unaffected."
                }
              ].map((prop, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: i * 0.2 }}
                  className="relative pl-8 border-l border-border/20"
                >
                  <div className="absolute top-0 left-0 -translate-x-1/2 bg-secondary p-2">
                    {prop.icon}
                  </div>
                  <h3 className="text-2xl font-black uppercase mb-4 mt-2">{prop.title}</h3>
                  <p className="text-muted-foreground/80 text-lg leading-relaxed">{prop.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Terms Section */}
        <section id="terms" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-20">
              <div className="lg:w-1/2">
                <h2 className="text-5xl font-black uppercase tracking-tighter mb-8 leading-[1.1]">
                  Terms &<br />Timelines
                </h2>
                <p className="text-xl text-muted-foreground mb-10">
                  Our advance amounts range from $5,000 to $900,000, with automated payments and flexible repayment terms based on your revenue.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div className="border border-border p-6">
                    <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">Amounts</div>
                    <div className="text-2xl font-black text-primary">$5k - $900k</div>
                  </div>
                  <div className="border border-border p-6 bg-foreground text-background">
                    <div className="text-sm font-bold uppercase tracking-wider mb-2 opacity-70">Factor Rate</div>
                    <div className="text-2xl font-black text-primary">1.1 - 1.5</div>
                  </div>
                  <div className="border border-border p-6">
                    <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">Holdback</div>
                    <div className="text-2xl font-black">10% - 25%</div>
                  </div>
                  <div className="border border-border p-6">
                    <div className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">Terms</div>
                    <div className="text-2xl font-black">3 - 18 mo</div>
                  </div>
                </div>
              </div>
              
              <div className="lg:w-1/2 bg-muted p-10 md:p-16 border-t-8 border-primary relative">
                <h3 className="text-3xl font-black uppercase mb-8">Ready for an estimate?</h3>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider">Average Monthly Revenue</label>
                    <div className="relative">
                      <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <input 
                        type="text" 
                        className="w-full h-14 pl-12 pr-4 bg-background border border-border focus:outline-none focus:border-primary text-lg transition-colors"
                        placeholder="e.g. 50,000"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider">Time in Business</label>
                    <select className="w-full h-14 px-4 bg-background border border-border focus:outline-none focus:border-primary text-lg transition-colors appearance-none">
                      <option>Less than 1 year</option>
                      <option>1 - 3 years</option>
                      <option>3+ years</option>
                    </select>
                  </div>
                  <Button className="w-full h-16 text-lg font-bold uppercase tracking-widest rounded-none mt-4 group" onClick={() => setApplyOpen(true)}>
                    Get Free Quote
                    <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Alternatives */}
        <section id="alternatives" className="py-32 px-6 bg-secondary text-secondary-foreground border-y border-border/20">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black uppercase text-center mb-16">Consider the Alternatives</h2>
            <p className="text-xl text-center text-muted-foreground/80 mb-16">
              If you qualify, there are lower-cost options to consider. Most of these have APRs between 8% and 25%. MCA rates can be much higher depending on risk.
            </p>
            
            <div className="space-y-4">
              {[
                { title: "Business Line of Credit", desc: "Flexible access, pay interest only on what you use" },
                { title: "SBA Loan", desc: "Government-backed with low rates and long terms" },
                { title: "Invoice Factoring", desc: "Get fast cash by selling unpaid invoices" },
                { title: "Equipment Financing", desc: "Spread out the cost of major purchases" },
              ].map((alt, i) => (
                <div key={i} className="group flex items-start sm:items-center gap-6 p-6 border border-border/20 hover:border-primary/50 transition-colors bg-background/5">
                  <div className="w-12 h-12 shrink-0 bg-primary/10 flex items-center justify-center text-primary font-black text-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    0{i + 1}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold uppercase tracking-wide">{alt.title}</h4>
                    <p className="text-muted-foreground/80 mt-1">{alt.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-32 px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8">
              When Speed Matters.
            </h2>
            <p className="text-2xl text-muted-foreground mb-12">
              Get an advance of capital based on your revenue. No hidden costs. No paperwork. 5-minute application.
            </p>
            <Button size="lg" className="h-20 px-12 text-2xl font-black uppercase tracking-widest rounded-none border-4 border-foreground hover:bg-transparent hover:text-foreground transition-all" onClick={() => setApplyOpen(true)}>
              Apply Online Now
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-background py-16 px-6 border-t-[16px] border-primary">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="text-3xl font-black tracking-tighter uppercase flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary text-primary-foreground flex items-center justify-center font-bold">E</div>
              <span>EzCash <span className="opacity-50">For Business</span></span>
            </div>
            <p className="text-muted-foreground/60 max-w-sm mb-8">
              Fast, flexible working capital for small businesses. Leveraging future credit card sales for immediate funding.
            </p>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest mb-6 opacity-50">Funding</h4>
            <ul className="space-y-4 font-medium">
              <li><a href="#" onClick={() => setApplyOpen(true)} className="hover:text-primary transition-colors">Apply Now</a></li>
              <li><a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a></li>
              <li><a href="#terms" className="hover:text-primary transition-colors">Rates & Terms</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest mb-6 opacity-50">Company</h4>
            <ul className="space-y-4 font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-background/10 text-sm text-muted-foreground/40 font-medium">
          © {new Date().getFullYear()} EzCash For Business. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
