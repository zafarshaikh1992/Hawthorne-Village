import { Star, Calendar } from "lucide-react";
import { clinic, readersChoice2026 as rc } from "@/lib/site-data";
import { useReveal } from "@/hooks/useReveal";

// Medal styling per award tier: metallic gradient disc + star colour.
const medal = {
  Platinum: {
    disc: "bg-gradient-to-br from-[#F1F5F9] to-[#94A3B8]",
    star: "fill-[#334155] text-[#334155]",
  },
  Gold: {
    disc: "bg-gradient-to-br from-[#FDE68A] to-[#D99A14]",
    star: "fill-[#7A4B00] text-[#7A4B00]",
  },
};

// Readers' Choice Awards 2026 section: official seal panel on the left,
// thank-you copy and the two winning categories on the right.
export default function ReadersChoice2026() {
  const leftRef = useReveal();
  const rightRef = useReveal();
  const ROOT = process.env.PUBLIC_URL;

  return (
    <section
      id={rc.sectionId}
      data-testid="readers-choice-2026"
      aria-labelledby="readers-choice-2026-title"
      className="scroll-mt-24 py-16 md:py-20 bg-gradient-to-b from-[#F4F8FF] to-white"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid lg:grid-cols-[45fr_55fr] gap-10 lg:gap-16 items-center">
          {/* LEFT: seal panel */}
          <div
            ref={leftRef}
            className="reveal relative overflow-hidden rounded-[32px] p-10 md:p-14 text-center text-white shadow-[0_30px_60px_-25px_rgba(10,25,47,0.55)]"
            style={{
              background:
                "radial-gradient(circle at 50% 42%, #2F6FB8 0%, #245583 48%, #0A192F 100%)",
            }}
          >
            {/* Soft highlight glow behind the seal */}
            <div className="pointer-events-none absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-white/20 blur-3xl" />

            <div className="relative">
              <img
                src={`${ROOT}${rc.seal}`}
                srcSet={`${ROOT}${rc.seal} 1x, ${ROOT}${rc.seal2x} 2x`}
                alt={rc.sealAlt}
                width="230"
                height="230"
                loading="lazy"
                className="mx-auto w-[180px] h-[180px] md:w-[230px] md:h-[230px] object-contain drop-shadow-[0_18px_30px_rgba(2,8,23,0.45)]"
              />
              <div className="mt-7 font-display font-semibold text-[22px] leading-tight">
                Readers&apos; Choice Awards 2026
              </div>
              <div className="mt-1.5 text-[14px] text-white/70">
                Official Winner · Milton, Ontario
              </div>
            </div>
          </div>

          {/* RIGHT: content */}
          <div ref={rightRef} className="reveal">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4E0] text-[#B86E00] text-[12px] font-bold uppercase tracking-[0.12em] px-3.5 py-2">
              ★ 2026 Readers&apos; Choice Winner
            </span>

            <h2
              id="readers-choice-2026-title"
              className="mt-5 font-display font-semibold text-[#0A192F] text-[34px] md:text-[46px] leading-[1.08] tracking-tight"
            >
              Voted one of Milton&apos;s best, <span className="text-[#F7A822]">twice over.</span>
            </h2>

            <p className="mt-5 text-[17px] leading-relaxed text-slate-600 max-w-xl">
              Thank you to every patient who voted for us. In the 2026 Readers&apos; Choice Awards,
              Milton recognized Hawthorne Village Dental Care in two categories. It means a lot to
              our whole team.
            </p>

            {/* Award cards */}
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {rc.awards.map((a) => (
                <a
                  key={a.tier}
                  href={a.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`readers-choice-2026-${a.tier.toLowerCase()}`}
                  className="group flex items-start gap-4 rounded-[20px] bg-white border border-slate-200 p-5 shadow-[0_10px_30px_-18px_rgba(10,25,47,0.35)] hover:-translate-y-0.5 hover:shadow-[0_22px_45px_-20px_rgba(10,25,47,0.45)] transition-all duration-300"
                >
                  <span
                    className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center shadow-[inset_0_1px_2px_rgba(255,255,255,0.7),inset_0_-2px_4px_rgba(0,0,0,0.18)] ${medal[a.tier].disc}`}
                  >
                    <Star className={`w-[22px] h-[22px] ${medal[a.tier].star}`} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                      {a.tier} winner
                    </span>
                    <span className="mt-1 block font-display font-semibold text-[18px] leading-snug text-[#0A192F]">
                      {a.title}
                    </span>
                    <span className="mt-0.5 block text-[13px] text-slate-500">
                      Milton · Readers&apos; Choice 2026
                    </span>
                    <span className="mt-2.5 block text-[13.5px] font-semibold text-[#1A73E8] group-hover:underline">
                      View official result →
                    </span>
                  </span>
                </a>
              ))}
            </div>

            {/* Footer row: primary CTA + past wins */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                data-testid="readers-choice-2026-book-btn"
                href={clinic.bookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-14 md:h-16 rounded-full bg-[#1A73E8] hover:bg-[#185ABC] text-white px-10 md:px-12 text-[16px] md:text-[17px] font-semibold tracking-wide uppercase shadow-[0_16px_40px_-10px_rgba(26,115,232,0.7)] hover:-translate-y-0.5 transition-all"
              >
                <Calendar className="w-5 h-5 mr-2.5" /> Book Online
              </a>
              <div className="leading-snug">
                <div className="text-[14px] text-slate-500">Also a Readers&apos; Choice winner</div>
                <div className="font-bold text-[#0A192F]">{rc.pastYears.join(" · ")}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
