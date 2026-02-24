import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import vaccinationImg from "@/assets/vaccination-notice.png";
import catNoticeImg from "@/assets/sofinanciranje-notice.png";

export function ImportantNotice() {
  return (
    <section className="bg-muted/30 py-16 lg:py-24" data-testid="section-news-ads">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
              Novice in oglasi
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Spremljajte najnovejša obvestila, ugodnosti in pomembne informacije za lastnike živali.
            </p>
            <div className="mt-6">
              <Link href="/novice">
                <Button>
                  Vse novice
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* First Notice: Blue Tongue */}
            <Link href="/novice/1">
              <div className="group relative aspect-square cursor-pointer overflow-hidden rounded-2xl shadow-lg transition-all hover:shadow-xl border border-slate-200">
                <img 
                  src={vaccinationImg} 
                  alt="Obvezno cepljenje goveda in drobnice v letu 2026" 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/40">
                  <span className="translate-y-4 text-sm font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    Preberi več
                  </span>
                </div>
              </div>
            </Link>

            {/* Second Notice: Cat Sterilization */}
            <Link href="/novice/2">
              <div className="group relative aspect-square cursor-pointer overflow-hidden rounded-2xl shadow-lg transition-all hover:shadow-xl border border-slate-200">
                <img 
                  src={catNoticeImg} 
                  alt="Sofinanciranje sterilizacije in kastracije mačk 2026" 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/40">
                  <span className="translate-y-4 text-sm font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    Preberi več
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
