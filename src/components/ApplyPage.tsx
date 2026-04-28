import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const FUNDING_AMOUNTS = [
  "$5,000 – $10,000",
  "$10,000 – $25,000",
  "$25,000 – $50,000",
  "$50,000 – $100,000",
  "$100,000 – $250,000",
  "$250,000 – $500,000",
  "$500,000 – $900,000",
];

const MONTHLY_REVENUES = [
  "Under $10,000",
  "$10,000 – $25,000",
  "$25,000 – $50,000",
  "$50,000 – $100,000",
  "$100,000 – $250,000",
  "$250,000+",
];

interface FormData {
  fundingAmount: string;
  monthlyRevenue: string;
  businessName: string;
  fullName: string;
  email: string;
  phone: string;
}

interface ApplyPageProps {
  onClose: () => void;
}

export default function ApplyPage({ onClose }: ApplyPageProps) {
  const [form, setForm] = useState<FormData>({
    fundingAmount: "",
    monthlyRevenue: "",
    businessName: "",
    fullName: "",
    email: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const isValid =
    form.fundingAmount &&
    form.monthlyRevenue &&
    form.businessName.trim() &&
    form.fullName.trim() &&
    form.email.trim() &&
    form.phone.trim();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.detail || "Submission failed");
      }
      setSubmitted(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-stretch md:items-center justify-center bg-black/60 backdrop-blur-sm p-0 md:p-6 overflow-y-auto"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ type: "spring", damping: 28, stiffness: 320 }}
        className="relative w-full md:max-w-5xl bg-background shadow-2xl flex flex-col md:flex-row min-h-screen md:min-h-0 md:max-h-[92vh] overflow-hidden border-t-8 border-primary"
      >
        {/* Left Panel */}
        <div className="hidden md:flex md:w-2/5 bg-foreground text-background flex-col justify-between p-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] border border-primary rounded-full" />
            <div className="absolute bottom-[-60px] right-[-60px] w-[300px] h-[300px] border border-primary rounded-full" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-16">
              <div className="w-10 h-10 bg-primary text-primary-foreground flex items-center justify-center font-black text-lg">E</div>
              <span className="text-xl font-black uppercase tracking-tighter">EzCash <span className="opacity-40">For Business</span></span>
            </div>
            <h2 className="text-4xl font-black uppercase leading-[1.1] mb-6 tracking-tighter">
              Lock In<br />Your Offer<br /><span className="text-primary">Today.</span>
            </h2>
            <p className="text-muted-foreground/70 text-lg leading-relaxed">
              No impact on your credit score. Same-day decisions with funding as fast as 24 hours.
            </p>
          </div>

          <div className="relative z-10 space-y-6">
            {[
              { icon: "01", label: "Apply in 2 minutes", sub: "Complete our simple online form" },
              { icon: "02", label: "Same-day approval", sub: "We review and decide fast" },
              { icon: "03", label: "Receive funding", sub: "Capital hits your account fast" },
            ].map((step) => (
              <div key={step.icon} className="flex gap-4 items-start">
                <div className="w-8 h-8 shrink-0 bg-primary/20 text-primary text-xs font-black flex items-center justify-center">
                  {step.icon}
                </div>
                <div>
                  <div className="font-bold text-sm uppercase tracking-wide">{step.label}</div>
                  <div className="text-xs text-muted-foreground/60 mt-0.5">{step.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel — Form */}
        <div className="flex-1 overflow-y-auto">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors z-20 text-xl font-black"
          >
            ✕
          </button>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full min-h-[500px] p-12 text-center"
              >
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-8">
                  <CheckCircle2 className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-4xl font-black uppercase tracking-tighter mb-4">Application<br />Received!</h3>
                <p className="text-muted-foreground text-lg max-w-sm">
                  Our team will review your application and reach out within 24 hours. Keep an eye on your inbox.
                </p>
                <Button onClick={onClose} className="mt-10 h-14 px-10 rounded-none uppercase font-black tracking-wider">
                  Back to Home
                </Button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSubmit}
                className="p-8 md:p-12 space-y-6"
              >
                <div className="mb-2">
                  <h3 className="text-2xl font-black uppercase tracking-tight">Get Your Offer</h3>
                  <p className="text-muted-foreground text-sm mt-1">Fill in the details below — takes under 2 minutes.</p>
                </div>

                {/* Funding Amount */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Choose Your Funding Amount <span className="text-primary">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={form.fundingAmount}
                      onChange={(e) => handleChange("fundingAmount", e.target.value)}
                      required
                      className="w-full h-14 px-4 pr-10 bg-muted border border-border focus:outline-none focus:border-primary text-base transition-colors appearance-none font-medium"
                    >
                      <option value="">Select Funding Amount</option>
                      {FUNDING_AMOUNTS.map((a) => <option key={a} value={a}>{a}</option>)}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none w-4 h-4" />
                  </div>
                </div>

                {/* Monthly Revenue */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Average Monthly Revenue <span className="text-primary">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={form.monthlyRevenue}
                      onChange={(e) => handleChange("monthlyRevenue", e.target.value)}
                      required
                      className="w-full h-14 px-4 pr-10 bg-muted border border-border focus:outline-none focus:border-primary text-base transition-colors appearance-none font-medium"
                    >
                      <option value="">Select Monthly Revenue</option>
                      {MONTHLY_REVENUES.map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none w-4 h-4" />
                  </div>
                </div>

                {/* Business Name */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Business Name <span className="text-primary">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.businessName}
                    onChange={(e) => handleChange("businessName", e.target.value)}
                    placeholder="Your Business Name"
                    required
                    className="w-full h-14 px-4 bg-muted border border-border focus:outline-none focus:border-primary text-base transition-colors font-medium placeholder:text-muted-foreground/50"
                  />
                </div>

                {/* Full Name */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Full Name <span className="text-primary">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    placeholder="Your Full Name"
                    required
                    className="w-full h-14 px-4 bg-muted border border-border focus:outline-none focus:border-primary text-base transition-colors font-medium placeholder:text-muted-foreground/50"
                  />
                </div>

                {/* Email + Phone side by side */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                      Email Address <span className="text-primary">*</span>
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="you@company.com"
                      required
                      className="w-full h-14 px-4 bg-muted border border-border focus:outline-none focus:border-primary text-base transition-colors font-medium placeholder:text-muted-foreground/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                      Phone Number <span className="text-primary">*</span>
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      placeholder="(555) 000-0000"
                      required
                      className="w-full h-14 px-4 bg-muted border border-border focus:outline-none focus:border-primary text-base transition-colors font-medium placeholder:text-muted-foreground/50"
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-4 bg-destructive/10 border border-destructive/30 text-destructive text-sm font-medium">
                    {error}
                  </div>
                )}

                <p className="text-xs text-muted-foreground">
                  By clicking Submit, you agree to our{" "}
                  <a href="#" className="underline hover:text-primary">Privacy Policy</a> &{" "}
                  <a href="#" className="underline hover:text-primary">Terms of Service</a>.
                  No impact on your credit score.
                </p>

                <Button
                  type="submit"
                  disabled={!isValid || loading}
                  className="w-full h-16 rounded-none text-lg font-black uppercase tracking-widest group disabled:opacity-50"
                >
                  {loading ? (
                    <><Loader2 className="w-5 h-5 mr-3 animate-spin" /> Submitting…</>
                  ) : (
                    <>Submit Application <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" /></>
                  )}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
