import { Star, Sparkles } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Alex Rivera",
      role: "CTO, Zephyr Analytics",
      text: "The speed at which Warrior Developers delivered our metric dashboard was unparalleled. We literally input our project ideas, verified the quotation, and had an active staging API link inside two weeks. It was key to locking in our seed round.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80"
    },
    {
      name: "Priya Nair",
      role: "Founder, Atlas Fintech",
      text: "Integrating secure native UPI deep-link routing on mobile was a massive friction point. The War.Dev team engineered a bulletproof React Native scanner that cut checkout drop-offs to practically zero. Professional, responsive, and brilliant.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
    },
    {
      name: "Dr. Marcus Vance",
      role: "Clinical Director, Genesis Health",
      text: "Our doctors were losing hours daily on compliance coding. Warrior Developers built an Electron application powered by the Gemini 3.5 API that turns medical prose into structured ICD-10 billings in seconds. Absolute operational magic.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&q=80"
    }
  ];

  return (
    <section id="testimonials-section" className="py-20 bg-neutral-50 dark:bg-neutral-900/20 border-t border-neutral-200 dark:border-neutral-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-blue-500/10 text-blue-500 text-[10px] font-mono uppercase font-bold">
            Real Client Reviews
          </span>
          <h2 className="mt-4 text-3xl font-sans font-bold text-neutral-950 dark:text-white tracking-tight">
            Loved By Pioneers & Engineers
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
            Hear from leading tech founders, clinicians, and enterprise operators who scaled using custom solutions crafted by War.Dev.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-white dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-900/80 hover:border-blue-500/20 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Stars */}
                <div className="flex gap-0.5 text-amber-500">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed italic">
                  "{rev.text}"
                </p>
              </div>

              <div className="mt-8 flex items-center gap-3 pt-4 border-t border-neutral-100 dark:border-neutral-900/60">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-10 h-10 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-sans font-bold text-xs text-neutral-900 dark:text-white">
                    {rev.name}
                  </h4>
                  <p className="text-[10px] font-mono text-neutral-400">
                    {rev.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
