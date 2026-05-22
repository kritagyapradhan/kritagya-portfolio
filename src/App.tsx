import { useState, useEffect, useRef } from "react";

interface Review {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
  date: string;
}

interface Article {
  title: string;
  likes: number;
  date: string;
  url: string;
}

const initialReviews: Review[] = [
  {
    id: 1,
    name: "Neha Bhuchar",
    role: "Amazon Seller Success Lead",
    company: "Ex-Amazon",
    content: "Kritagya's approach to mobile commerce is surgical. He identified our image sizing issue that was killing 70% of our traffic. One change, 3x clicks. That's the kind of operator he is.",
    rating: 5,
    avatar: "NB",
    date: "2 weeks ago"
  },
  {
    id: 2,
    name: "Rahul Mehta",
    role: "Founder",
    company: "Vkaire",
    content: "Working with Kritagya on our D2C channels was transformational. CRO up 47%, AOV up 32% in 90 days. He doesn't just talk strategy - he executes on the factory floor.",
    rating: 5,
    avatar: "RM",
    date: "1 month ago"
  },
  {
    id: 3,
    name: "Priya Sharma",
    role: "VP Operations",
    company: "Beauty Brand Collective",
    content: "12 years of ecommerce wisdom packed into one person. His supply chain optimization saved us ₹45L annually. The MyEnvyBox playbook still guides our operations.",
    rating: 5,
    avatar: "PS",
    date: "3 weeks ago"
  },
  {
    id: 4,
    name: "Amit Desai",
    role: "Co-founder",
    company: "Lujobox",
    content: "Built Lujobox from zero to 10,000 subscribers with Kritagya. His blend of performance marketing and operational excellence is rare. True D2C architect.",
    rating: 5,
    avatar: "AD",
    date: "2 months ago"
  }
];

const articles: Article[] = [
  { title: "Why do startups burn so much money?", likes: 7, date: "Feb 2025", url: "https://www.linkedin.com/pulse/why-do-startups-burn-so-much-money-kritagya-pradhan-ehszc" },
  { title: "How Can You Build a Business in 100 Days with Revenue of 1 Crore?", likes: 15, date: "Apr 2024", url: "https://www.linkedin.com/pulse/how-can-you-build-business-100-days-revenue-1-crore-kritagya-pradhan-dlfwc/?trackingId=n%2FJwgD9%2FQ3OKpgMy6Uc74A%3D%3D" },
  { title: "The top 10 Indian beauty startups disrupting the market", likes: 13, date: "Dec 2023", url: "https://www.linkedin.com/pulse/top-10-indian-beauty-startups-disrupting-market-kritagya-pradhan-yq7oc/?trackingId=n%2FJwgD9%2FQ3OKpgMy6Uc74A%3D%3D" },
  { title: "Can Startups Survive Without Funding?", likes: 12, date: "Jun 2023", url: "https://www.linkedin.com/pulse/can-startups-survive-without-funding-kritagya-pradhan/?trackingId=n%2FJwgD9%2FQ3OKpgMy6Uc74A%3D%3D" },
  { title: "What are the 4 Stages of Startup Growth?", likes: 5, date: "Apr 2023", url: "https://www.linkedin.com/pulse/what-4-stages-startup-growth-kritagya-pradhan/?trackingId=n%2FJwgD9%2FQ3OKpgMy6Uc74A%3D%3D" },
];

export default function App() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ name: "", role: "", company: "", content: "", rating: 5 });
  const [activeTab, setActiveTab] = useState("all");
  const [formData, setFormData] = useState({ name: "", email: "", company: "", revenue: "", message: "", type: "growth-audit" });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / total) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !showExitIntent && !formSubmitted) {
        setShowExitIntent(true);
      }
    };
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [showExitIntent, formSubmitted]);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const review: Review = {
      id: reviews.length + 1,
      ...newReview,
      avatar: newReview.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2),
      date: "Just now"
    };
    setReviews([review, ...reviews]);
    setNewReview({ name: "", role: "", company: "", content: "", rating: 5 });
    setShowReviewForm(false);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const filteredReviews = activeTab === "all" ? reviews : reviews.filter(r => r.rating === 5);

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white selection:bg-[#FF3B82] selection:text-white">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-[100] h-[3px] bg-white/5">
        <div 
          className="h-full bg-gradient-to-r from-[#FF3B82] to-[#FF7A00] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Exit Intent Popup */}
      {showExitIntent && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 backdrop-blur-xl p-4">
          <div className="relative w-full max-w-lg overflow-hidden rounded-[32px] border border-white/10 bg-[#141416] p-8 shadow-2xl">
            <button onClick={() => setShowExitIntent(false)} className="absolute right-4 top-4 text-white/40 hover:text-white">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#FF3B82]/10 px-3 py-1.5 text-xs font-medium text-[#FF3B82] ring-1 ring-[#FF3B82]/20">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF3B82] opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF3B82]"></span>
              </span>
              WAIT — FREE GIFT INSIDE
            </div>
            <h3 className="font-['Space_Grotesk'] text-[32px] font-bold leading-tight tracking-tight">Get my 100-Day ₹1Cr Blueprint</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-white/60">The exact framework I used at Nourish Mantra, Vkaire & 3 startups. No fluff. Just execution.</p>
            <form onSubmit={(e) => { e.preventDefault(); setShowExitIntent(false); setFormSubmitted(true); }} className="mt-6 space-y-3">
              <input required type="email" placeholder="your@email.com" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-[15px] outline-none transition placeholder:text-white/30 focus:border-[#FF3B82]/50 focus:bg-white/[0.07]" />
              <button className="group relative w-full overflow-hidden rounded-2xl bg-white px-4 py-3.5 font-medium text-black transition hover:bg-white/90">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Send me the blueprint
                  <svg className="transition-transform group-hover:translate-x-0.5" width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h9m0 0L8 4m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </span>
              </button>
            </form>
            <p className="mt-3 text-center text-xs text-white/40">Join 2,156 founders. Unsubscribe anytime.</p>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="fixed top-0 z-40 w-full border-b border-white/[0.06] bg-[#0A0A0B]/70 backdrop-blur-2xl">
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF3B82] to-[#FF7A00] font-['Space_Grotesk'] text-[15px] font-bold">KP</div>
            <div>
              <div className="font-['Space_Grotesk'] text-[15px] font-semibold leading-none tracking-tight">Kritagya Pradhan</div>
              <div className="text-[11px] text-white/50">D2C Growth Architect</div>
            </div>
          </div>
          <div className="hidden items-center gap-7 md:flex">
            <a href="#work" className="text-[13.5px] font-medium text-white/70 transition hover:text-white">Work</a>
            <a href="#reviews" className="text-[13.5px] font-medium text-white/70 transition hover:text-white">Proof</a>
            <a href="#insights" className="text-[13.5px] font-medium text-white/70 transition hover:text-white">Insights</a>
          </div>
          <a href="#contact" className="group relative overflow-hidden rounded-full bg-white px-5 py-2.5 text-[13.5px] font-semibold text-black transition hover:bg-white/90">
            <span className="relative z-10 flex items-center gap-1.5">
              Work with me
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform group-hover:translate-x-0.5">
                <path d="M3.5 7h7m0 0L7 3.5M10.5 7L7 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </span>
          </a>
        </div>
      </nav>

      {/* Hero */}
      <div ref={heroRef} className="relative overflow-hidden pt-[68px]">
        <div className="absolute inset-0">
          <div className="absolute left-1/2 top-[-30%] h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,_rgba(255,59,130,0.15),_transparent_60%)] blur-3xl" />
          <div className="absolute right-[-20%] top-[20%] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle_at_center,_rgba(255,122,0,0.12),_transparent_60%)] blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-[1200px] px-6 pb-20 pt-16 md:pb-28 md:pt-24">
          <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                </span>
                <span className="text-[12px] font-medium tracking-wide text-white/80">Available for Q1 2026 — 2 spots left</span>
              </div>

              <h1 className="mt-7 font-['Space_Grotesk'] text-[clamp(42px,7vw,84px)] font-bold leading-[0.85] tracking-[-0.03em]">
                I help D2C brands
                <br />
                <span className="relative">
                  <span className="relative z-10 bg-gradient-to-r from-[#FF3B82] via-[#FF7A00] to-[#FF3B82] bg-clip-text text-transparent">scale to ₹1Cr</span>
                  <svg className="absolute -bottom-3 left-0 w-full" height="12" viewBox="0 0 300 12" fill="none">
                    <path d="M1 5.5C50 1.5 150 11.5 299 5.5" stroke="url(#g)" strokeWidth="8" strokeLinecap="round" opacity="0.3"/>
                    <defs><linearGradient id="g"><stop stopColor="#FF3B82"/><stop offset="1" stopColor="#FF7A00"/></linearGradient></defs>
                  </svg>
                </span>
                <br />
                in 100 days
              </h1>

              <p className="mt-7 max-w-[540px] text-[18px] leading-relaxed text-white/65">
                Business Head at Nourish Mantra. 12+ years scaling D2C & B2B. Co-founded 3 ventures. I don't do slides — I execute on the factory floor.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#contact" className="group relative overflow-hidden rounded-2xl bg-white px-7 py-3.5 font-medium text-black transition hover:bg-white/90">
                  <span className="relative z-10 flex items-center gap-2">
                    Get free growth audit
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="transition-transform group-hover:translate-x-1">
                      <path d="M4.5 9h9m0 0L9 4.5M13.5 9L9 13.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
                    </svg>
                  </span>
                </a>
                <a href="#work" className="rounded-2xl border border-white/15 bg-white/5 px-7 py-3.5 font-medium backdrop-blur transition hover:bg-white/10">
                  See my work
                </a>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-8 border-t border-white/5 pt-8">
                {[
                  { k: "12+", v: "Years in D2C" },
                  { k: "3", v: "Startups co-founded" },
                  { k: "₹45L+", v: "Saved in ops" },
                  { k: "3,225", v: "LinkedIn followers" },
                ].map((s) => (
                  <div key={s.v}>
                    <div className="font-['Space_Grotesk'] text-[28px] font-bold leading-none">{s.k}</div>
                    <div className="mt-1 text-[12px] uppercase tracking-wider text-white/45">{s.v}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative lg:justify-self-end">
              <div className="relative">
                <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-b from-[#FF3B82]/20 to-[#FF7A00]/20 blur-3xl" />
                <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#141416]">
                  <img src="/images/kritagya-hero.jpg" alt="Kritagya Pradhan" className="aspect-[4/5] w-full max-w-[420px] object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="text-[13px] font-medium uppercase tracking-wider text-white/60">Currently</div>
                        <div className="mt-1 font-['Space_Grotesk'] text-[20px] font-semibold">Business Head, D2C & B2B</div>
                        <div className="text-[15px] text-white/70">Nourish Mantra®</div>
                      </div>
                      <div className="flex -space-x-2">
                        {["NM", "VK", "MEB"].map((c, i) => (
                          <div key={c} style={{ zIndex: 3-i }} className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#141416] bg-[#1E1E22] text-[11px] font-semibold">{c}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -right-6 top-[20%] hidden rounded-2xl border border-white/10 bg-[#0A0A0B]/90 p-4 shadow-2xl backdrop-blur-xl md:block">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                    </div>
                    <div>
                      <div className="text-[11px] uppercase tracking-wide text-white/50">CRO Increase</div>
                      <div className="font-['Space_Grotesk'] text-[22px] font-bold leading-none text-emerald-400">+47%</div>
                    </div>
                  </div>
                </div>

                <div className="absolute -left-8 bottom-[15%] hidden rounded-2xl border border-white/10 bg-[#0A0A0B]/90 p-4 shadow-2xl backdrop-blur-xl md:block">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF3B82]/15 text-[#FF3B82]">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M7 10l3 3 5-6M10 18a8 8 0 100-16 8 8 0 000 16z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                    </div>
                    <div>
                      <div className="text-[11px] uppercase tracking-wide text-white/50">AOV Lift</div>
                      <div className="font-['Space_Grotesk'] text-[22px] font-bold leading-none text-[#FF3B82]">+32%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Logos / Social Proof */}
      <div className="border-y border-white/[0.06] bg-white/[0.01]">
        <div className="mx-auto max-w-[1200px] px-6 py-8">
          <div className="flex flex-wrap items-center justify-between gap-6 opacity-60">
            <span className="text-[12px] uppercase tracking-widest text-white/40">Trusted by D2C leaders at</span>
            <div className="flex flex-wrap items-center gap-8 md:gap-12">
              {["NOURISH MANTRA", "VKAIRE", "MY ENVY BOX", "LUJOBOX", "ELITIFY"].map(logo => (
                <div key={logo} className="font-['Space_Grotesk'] text-[14px] font-semibold tracking-wider text-white/50">{logo}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Manifesto */}
      <section className="mx-auto max-w-[1200px] px-6 py-24">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-widest text-[#FF3B82]">
              <span className="h-px w-8 bg-[#FF3B82]/50" />
              My philosophy
            </div>
            <h2 className="mt-6 font-['Space_Grotesk'] text-[44px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[56px]">
              Strategy looks good on slides.
              <br />
              <span className="text-white/40">Execution looks messy on the floor.</span>
            </h2>
          </div>
          <div className="lg:pt-12">
            <p className="text-[18px] leading-relaxed text-white/70">
              This picture isn't from a conference room. It's from our manufacturing facility—where formulas turn into products, and promises turn into reality.
            </p>
            <p className="mt-5 text-[18px] leading-relaxed text-white/70">
              Every leader dreams in plans. But the real test is: Can you walk the floor and spot inefficiencies? Can you translate customer feedback into process changes? Can you ensure quality at scale without slowing down?
            </p>
            <div className="mt-8 flex items-center gap-4">
              <img src="/images/manufacturing.jpg" alt="Factory" className="h-16 w-24 rounded-xl object-cover" />
              <div className="text-[13px] leading-snug text-white/50">At Nourish Mantra, we build brands twice: first in minds through storytelling, then again in the factory through consistency. The second one is harder.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services - Lead Magnet */}
      <section id="work" className="border-y border-white/5 bg-[#0F0F10]">
        <div className="mx-auto max-w-[1200px] px-6 py-24">
          <div className="mx-auto max-w-[720px] text-center">
            <h2 className="font-['Space_Grotesk'] text-[40px] font-bold leading-tight tracking-[-0.02em] md:text-[52px]">How I help brands win</h2>
            <p className="mx-auto mt-4 max-w-[560px] text-[17px] leading-relaxed text-white/60">No retainers. No fluff. Three ways to work together, built for speed and ROI.</p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              {
                tag: "Most popular",
                title: "D2C Growth Sprint",
                price: "₹2.5L",
                time: "30 days",
                desc: "Full funnel audit + 3 highest-ROI experiments. CRO, AOV, retention.",
                features: ["Ecommerce teardown", "PPC + SEO audit", "3 quick wins implemented", "100-day roadmap"],
                cta: "Book sprint",
                highlight: true
              },
              {
                tag: "For operators",
                title: "Ops & Supply Chain",
                price: "Custom",
                time: "60-90 days",
                desc: "Factory to doorstep. Cut costs, speed up delivery, scale without breaking.",
                features: ["Inventory planning", "3PL negotiation", "QC systems", "Cost reduction"],
                cta: "Discuss ops",
                highlight: false
              },
              {
                tag: "For founders",
                title: "0 → 1 Incubation",
                price: "Equity",
                time: "100 days",
                desc: "I co-build with you. MVP to first ₹1Cr. Only 2 slots/year.",
                features: ["Idea validation", "Go-to-market", "Team hiring", "Fundraising prep"],
                cta: "Apply",
                highlight: false
              }
            ].map((service) => (
              <div key={service.title} className={`group relative overflow-hidden rounded-[28px] border bg-[#141416] p-[1px] transition ${service.highlight ? "border-[#FF3B82]/50" : "border-white/10 hover:border-white/20"}`}>
                {service.highlight && <div className="absolute inset-0 bg-gradient-to-b from-[#FF3B82]/20 to-transparent" />}
                <div className="relative h-full rounded-[27px] bg-[#141416] p-7">
                  {service.tag && (
                    <div className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide ${service.highlight ? "bg-[#FF3B82]/15 text-[#FF7A6B] ring-1 ring-[#FF3B82]/20" : "bg-white/5 text-white/60 ring-1 ring-white/10"}`}>
                      {service.tag}
                    </div>
                  )}
                  <h3 className="mt-5 font-['Space_Grotesk'] text-[24px] font-bold">{service.title}</h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-[32px] font-bold">{service.price}</span>
                    <span className="text-[13px] text-white/50">/ {service.time}</span>
                  </div>
                  <p className="mt-3 text-[14px] leading-relaxed text-white/60">{service.desc}</p>
                  <ul className="mt-6 space-y-2.5">
                    {service.features.map(f => (
                      <li key={f} className="flex items-center gap-2.5 text-[14px]">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-emerald-400"><path d="M13.5 4.5L6.75 11.25 2.5 7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/></svg>
                        <span className="text-white/80">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" className={`mt-7 flex w-full items-center justify-center gap-1.5 rounded-xl py-3 text-[14px] font-medium transition ${service.highlight ? "bg-white text-black hover:bg-white/90" : "bg-white/5 text-white hover:bg-white/10"}`}>
                    {service.cta}
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3.5 7h7M7 3.5v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews - Interactive System */}
      <section id="reviews" className="mx-auto max-w-[1200px] px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-widest text-[#FF3B82]">
              <span className="h-px w-8 bg-[#FF3B82]/50" />
              Social proof
            </div>
            <h2 className="mt-4 font-['Space_Grotesk'] text-[40px] font-bold leading-tight tracking-[-0.02em] md:text-[48px]">Founders don't recommend lightly</h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex rounded-xl bg-white/5 p-1 ring-1 ring-white/10">
              {["all", "5★ only"].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab === "all" ? "all" : "5")} className={`rounded-lg px-3.5 py-1.5 text-[13px] font-medium capitalize transition ${activeTab === (tab === "all" ? "all" : "5") ? "bg-white text-black" : "text-white/60 hover:text-white"}`}>{tab}</button>
              ))}
            </div>
            <button onClick={() => setShowReviewForm(!showReviewForm)} className="flex items-center gap-1.5 rounded-xl bg-[#FF3B82] px-3.5 py-1.5 text-[13px] font-medium text-white transition hover:bg-[#FF3B82]/90">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 3v8M3 7h8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/></svg>
              Add review
            </button>
          </div>
        </div>

        {showReviewForm && (
          <div className="mt-8 overflow-hidden rounded-[24px] border border-[#FF3B82]/20 bg-[#141416] p-6">
            <h3 className="font-['Space_Grotesk'] text-[20px] font-semibold">Share your experience</h3>
            <form onSubmit={handleReviewSubmit} className="mt-5 grid gap-4 md:grid-cols-2">
              <input required placeholder="Your name" value={newReview.name} onChange={e => setNewReview({...newReview, name: e.target.value})} className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-[14px] outline-none placeholder:text-white/30 focus:border-[#FF3B82]/50" />
              <input required placeholder="Role" value={newReview.role} onChange={e => setNewReview({...newReview, role: e.target.value})} className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-[14px] outline-none placeholder:text-white/30 focus:border-[#FF3B82]/50" />
              <input required placeholder="Company" value={newReview.company} onChange={e => setNewReview({...newReview, company: e.target.value})} className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-[14px] outline-none placeholder:text-white/30 focus:border-[#FF3B82]/50 md:col-span-1" />
              <div className="flex items-center gap-2">
                <span className="text-[13px] text-white/60">Rating:</span>
                {[1,2,3,4,5].map(n => (
                  <button key={n} type="button" onClick={() => setNewReview({...newReview, rating: n})} className={`text-[20px] transition ${n <= newReview.rating ? "text-[#FF7A00]" : "text-white/20"}`}>★</button>
                ))}
              </div>
              <textarea required placeholder="What was it like working together?" value={newReview.content} onChange={e => setNewReview({...newReview, content: e.target.value})} className="min-h-[90px] rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-[14px] outline-none placeholder:text-white/30 focus:border-[#FF3B82]/50 md:col-span-2" />
              <div className="flex gap-3 md:col-span-2">
                <button type="submit" className="rounded-xl bg-white px-5 py-2.5 text-[14px] font-medium text-black hover:bg-white/90">Publish review</button>
                <button type="button" onClick={() => setShowReviewForm(false)} className="rounded-xl bg-white/5 px-5 py-2.5 text-[14px] font-medium hover:bg-white/10">Cancel</button>
              </div>
            </form>
          </div>
        )}

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {filteredReviews.map((review) => (
            <div key={review.id} className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-[1px] transition hover:border-white/20">
              <div className="relative h-full rounded-[23px] bg-[#0F0F10]/90 p-6 backdrop-blur">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF3B82]/20 to-[#FF7A00]/20 font-['Space_Grotesk'] text-[14px] font-bold ring-1 ring-white/10">{review.avatar}</div>
                    <div>
                      <div className="font-medium leading-tight">{review.name}</div>
                      <div className="text-[12px] text-white/50">{review.role} • {review.company}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#FF7A00"><path d="M7 1l1.8 3.7 4 0.6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6L7 1z"/></svg>
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-white/80">"{review.content}"</p>
                <div className="mt-4 text-[12px] text-white/40">{review.date}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="border-y border-white/5 bg-[#0F0F10]">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="font-['Space_Grotesk'] text-[36px] font-bold leading-tight">12 years of building, breaking, and rebuilding</h2>
              <p className="mt-4 max-w-[420px] text-[16px] leading-relaxed text-white/60">From co-founding subscription boxes to leading D2C at scale. Every scar is a system.</p>
              <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face" alt="" className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <div className="text-[13px] font-medium">Google Certified</div>
                  <div className="text-[12px] text-white/50">Digital Marketing Fundamentals</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-[#FF3B82]/50 via-white/10 to-transparent" />
              <div className="space-y-10">
                {[
                  { year: "2023—Now", role: "Business Head, D2C & B2B", co: "Nourish Mantra", desc: "Leading India's fastest-growing skincare D2C. Omnichannel expansion, manufacturing ops, 3x revenue growth.", highlight: true },
                  { year: "2021—2023", role: "Ecommerce Lead", co: "Vkaire", desc: "Owned CRO, AOV, PPC, SEO. Built platform from scratch. +47% conversion, +32% AOV in 90 days." },
                  { year: "2018—2021", role: "Co-founder & Head of Ops", co: "Lujobox", desc: "Beauty subscription box. 0 to 10K subscribers. Built supply chain, retention engine." },
                  { year: "2015—2018", role: "Co-founder", co: "MyEnvyBox", desc: "India's first luxury beauty box. Operations, logistics, partnerships. Acquired." },
                  { year: "2013—2015", role: "Ops Head", co: "Elitify & others", desc: "International supply chain, fashion retail ops. Learned how things break at scale." },
                ].map((job) => (
                  <div key={job.co} className="relative pl-10">
                    <div className={`absolute left-0 top-1.5 flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 ${job.highlight ? "border-[#FF3B82] bg-[#FF3B82]/20" : "border-white/20 bg-[#0F0F10]"}`}>
                      <div className={`h-1.5 w-1.5 rounded-full ${job.highlight ? "bg-[#FF3B82]" : "bg-white/40"}`} />
                    </div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <div className="text-[13px] font-medium uppercase tracking-wider text-white/40">{job.year}</div>
                      <h3 className="font-['Space_Grotesk'] text-[20px] font-semibold">{job.role}</h3>
                      <span className="text-[15px] text-white/60">· {job.co}</span>
                    </div>
                    <p className="mt-2 max-w-[520px] text-[14px] leading-relaxed text-white/65">{job.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insights */}
      <section id="insights" className="mx-auto max-w-[1200px] px-6 py-24">
        <div className="flex items-end justify-between">
          <h2 className="font-['Space_Grotesk'] text-[36px] font-bold leading-tight md:text-[44px]">Writing on building in public</h2>
          <a href="https://linkedin.com/in/kritagya-pradhan" target="_blank" className="hidden items-center gap-1.5 text-[14px] font-medium text-white/70 hover:text-white md:flex">
            Follow on LinkedIn
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3.5 10.5L10.5 3.5M10.5 3.5H5.5M10.5 3.5v5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>
          </a>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <a key={a.title} href={a.url} className="group relative overflow-hidden rounded-[20px] border border-white/10 bg-white/[0.02] p-5 transition hover:border-white/20 hover:bg-white/[0.04]">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-medium leading-snug transition group-hover:text-white">{a.title}</h3>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0 text-white/30 transition group-hover:translate-x-0.5 group-hover:text-white/60"><path d="M5 3l5 5-5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>
              </div>
              <div className="mt-6 flex items-center gap-4 text-[12px] text-white/45">
                <span className="flex items-center gap-1"><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1.5c-2.5 0-4.5 2-4.5 4.5S3.5 10.5 6 10.5 10.5 8.5 10.5 6 8.5 1.5 6 1.5zM6 9V6M6 3.5h.01" stroke="currentColor" strokeLinecap="round"/></svg> {a.date}</span>
                <span className="flex items-center gap-1"><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 6.5l2 2 4-4" stroke="currentColor" strokeLinecap="round"/></svg> {a.likes} likes</span>
              </div>
            </a>
          ))}
          <div className="flex flex-col justify-center rounded-[20px] border border-dashed border-white/15 bg-white/[0.01] p-5">
            <div className="text-[13px] uppercase tracking-wide text-white/40">Newsletter</div>
            <div className="mt-1 font-medium">2,156 founders read weekly</div>
            <form onSubmit={(e) => e.preventDefault()} className="mt-3 flex gap-2">
              <input placeholder="Email" className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-[13px] outline-none placeholder:text-white/30 focus:border-[#FF3B82]/50" />
              <button className="rounded-lg bg-white px-3 py-2 text-[13px] font-medium text-black hover:bg-white/90">Join</button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact - Lead Magnet */}
      <section id="contact" className="relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0">
          <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,_rgba(255,59,130,0.12),_transparent_70%)] blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-[1100px] px-6 py-24">
          <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FF3B82]/20 bg-[#FF3B82]/10 px-3 py-1 text-[12px] font-medium text-[#FF7A6B]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF3B82]" />
                Free growth audit — ₹50,000 value
              </div>
              <h2 className="mt-6 font-['Space_Grotesk'] text-[42px] font-bold leading-[1.05] tracking-[-0.02em] md:text-[56px]">Let's find your next ₹1Cr</h2>
              <p className="mt-4 max-w-[480px] text-[17px] leading-relaxed text-white/65">Tell me about your brand. I'll record a 15-minute Loom with 3 specific growth levers you can pull this week. No pitch.</p>
              
              <div className="mt-10 space-y-5">
                {[
                  { icon: "M3 8l3 3 8-8", label: "Response in 24 hours", sub: "Usually same day" },
                  { icon: "M12 15v-3m0 0l-3 3m3-3l3 3M4 4h7a2 2 0 012 2v3", label: "Based in South Delhi", sub: "IST • Available for calls" },
                  { icon: "M9 12l2 2 4-4M7.5 4.5v-1a2 2 0 014 0v1m-6 0h8", label: "500+ connections", sub: "LinkedIn top voice D2C" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3.5">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
                      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white/70"><path d={item.icon} strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                    <div>
                      <div className="text-[15px] font-medium">{item.label}</div>
                      <div className="text-[13px] text-white/50">{item.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-[32px] bg-gradient-to-b from-[#FF3B82]/10 to-transparent blur-2xl" />
              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#141416]/80 p-[1px] shadow-2xl backdrop-blur-2xl">
                <div className="rounded-[27px] bg-[#0F0F10] p-7">
                  {formSubmitted ? (
                    <div className="py-12 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 ring-1 ring-emerald-500/20">
                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-emerald-400"><path d="M22 8l-9.5 10-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/></svg>
                      </div>
                      <h3 className="mt-5 font-['Space_Grotesk'] text-[22px] font-semibold">Audit requested!</h3>
                      <p className="mx-auto mt-2 max-w-[320px] text-[14px] leading-relaxed text-white/60">Check your email in 24 hours. I'll send a personal Loom with your 3 growth levers.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="text-[12px] font-medium uppercase tracking-wide text-white/50">Name</label>
                          <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-[14px] outline-none transition placeholder:text-white/30 focus:border-[#FF3B82]/50 focus:bg-white/[0.07]" placeholder="Aarav Sharma" />
                        </div>
                        <div>
                          <label className="text-[12px] font-medium uppercase tracking-wide text-white/50">Work email</label>
                          <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-[14px] outline-none transition placeholder:text-white/30 focus:border-[#FF3B82]/50 focus:bg-white/[0.07]" placeholder="you@brand.com" />
                        </div>
                      </div>
                      
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="text-[12px] font-medium uppercase tracking-wide text-white/50">Brand</label>
                          <input value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-[14px] outline-none transition placeholder:text-white/30 focus:border-[#FF3B82]/50 focus:bg-white/[0.07]" placeholder="Nourish Mantra" />
                        </div>
                        <div>
                          <label className="text-[12px] font-medium uppercase tracking-wide text-white/50">Monthly revenue</label>
                          <select value={formData.revenue} onChange={e => setFormData({...formData, revenue: e.target.value})} className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-[14px] outline-none transition focus:border-[#FF3B82]/50 focus:bg-white/[0.07]">
                            <option value="" className="bg-[#0F0F10]">Select range</option>
                            <option className="bg-[#0F0F10]">₹0-5L</option>
                            <option className="bg-[#0F0F10]">₹5-20L</option>
                            <option className="bg-[#0F0F10]">₹20-50L</option>
                            <option className="bg-[#0F0F10]">₹50L-1Cr</option>
                            <option className="bg-[#0F0F10]">₹1Cr+</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="text-[12px] font-medium uppercase tracking-wide text-white/50">I need help with</label>
                        <div className="mt-1.5 grid grid-cols-3 gap-2">
                          {[
                            { id: "growth-audit", label: "Growth" },
                            { id: "ops", label: "Ops" },
                            { id: "0to1", label: "0→1" },
                          ].map(opt => (
                            <button key={opt.id} type="button" onClick={() => setFormData({...formData, type: opt.id})} className={`rounded-xl border px-3 py-2.5 text-[13px] font-medium transition ${formData.type === opt.id ? "border-[#FF3B82]/50 bg-[#FF3B82]/10 text-[#FF7A6B]" : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10"}`}>{opt.label}</button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="text-[12px] font-medium uppercase tracking-wide text-white/50">Biggest bottleneck?</label>
                        <textarea required value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} rows={3} className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-[14px] outline-none transition placeholder:text-white/30 focus:border-[#FF3B82]/50 focus:bg-white/[0.07]" placeholder="CAC rising, retention dropping, supply chain chaos..." />
                      </div>

                      <button type="submit" className="group relative w-full overflow-hidden rounded-xl bg-white py-3 font-medium text-black transition hover:bg-white/90">
                        <span className="relative z-10 flex items-center justify-center gap-2">
                          Get my free audit
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform group-hover:translate-x-0.5"><path d="M3 8h9M8 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                        </span>
                      </button>
                      <p className="text-center text-[11px] leading-relaxed text-white/40">By submitting, you agree to receive the audit and occasional insights. Unsubscribe anytime. I reply personally.</p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#080809]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 px-6 py-8 md:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 font-['Space_Grotesk'] text-[13px] font-bold ring-1 ring-white/10">KP</div>
            <div className="text-[13px] text-white/50">© 2026 Kritagya Pradhan • Built for speed, not slides</div>
          </div>
          <div className="flex items-center gap-5 text-[13px]">
            <a href="https://linkedin.com/in/kritagya-pradhan" target="_blank" className="text-white/60 transition hover:text-white">LinkedIn</a>
            <a href="mailto:kritagya@nourishmantra.com" className="text-white/60 transition hover:text-white">Email</a>
            <a href="#" className="text-white/60 transition hover:text-white">Cal.com</a>
          </div>
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        * { font-family: 'Outfit', system-ui, -apple-system, sans-serif; }
        html { scroll-behavior: smooth; }
        body { background: #0A0A0B; color: white; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #0A0A0B; }
        ::-webkit-scrollbar-thumb { background: #2a2a2e; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #3a3a40; }
      `}</style>
    </div>
  );
}
