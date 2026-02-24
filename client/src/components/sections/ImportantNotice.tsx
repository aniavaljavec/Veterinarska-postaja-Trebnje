import { Link } from "wouter";
import { Container } from "@/components/layout/Container";
import vaccinationImg from "@/assets/vaccination-notice.png";
import catNoticeImg from "@/assets/sofinanciranje-notice.png";

export function ImportantNotice() {
  return (
    <section className="py-16 lg:py-24" data-testid="section-news-ads">
      <Container>
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Novice in oglasi
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* First Notice: Blue Tongue */}
          <Link href="/novice/1">
            <div className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-lg transition-all hover:shadow-xl border border-slate-200">
              <img 
                src={vaccinationImg} 
                alt="Obvezno cepljenje goveda in drobnice v letu 2026" 
                className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/40">
                <span className="translate-y-4 font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  Preberi več
                </span>
              </div>
            </div>
          </Link>

          {/* Second Notice: Cat Sterilization */}
          <Link href="/novice/2">
            <div className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-lg transition-all hover:shadow-xl border border-slate-200">
              <img 
                src={catNoticeImg} 
                alt="Sofinanciranje sterilizacije in kastracije mačk 2026" 
                className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/40">
                <span className="translate-y-4 font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  Preberi več
                </span>
              </div>
            </div>
          </Link>
        </div>
      </Container>
    </section>
  );
}
