import { Card, CardContent } from "../../components/ui/card";
import { BrandTrustMetricsSection } from "./sections/BrandTrustMetricsSection";
import { ClientTestimonialsSection } from "./sections/ClientTestimonialsSection";
import { CreativeServicesOverviewSection } from "./sections/CreativeServicesOverviewSection/CreativeServicesOverviewSection";
import { EngagementClipSection } from "./sections/EngagementClipSection/EngagementClipSection";
import { GlobalFooterSection } from "./sections/GlobalFooterSection";
import { HeroCopySection } from "./sections/HeroCopySection";
import { HeroMediaSection } from "./sections/HeroMediaSection";
import { PrimaryNavigationSection } from "./sections/PrimaryNavigationSection";
import { ServiceDeliverablesSection } from "./sections/ServiceDeliverablesSection";
import { ShortFormInsightSection } from "./sections/ShortFormInsightSection";
import { VideoShowcaseSection } from "./sections/VideoShowcaseSection/VideoShowcaseSection";

const socialIcons = [{ alt: "Frame", src: "/frame-419.svg" }];

export const ShortFromVideo = (): JSX.Element => {
  return (
    <main className="w-full bg-white">
      <div className="relative mx-auto flex w-full flex-col overflow-hidden bg-white">
        <div className="relative">
          <PrimaryNavigationSection />
          <section className="relative bg-white">
            <div className="mx-auto grid w-full max-w-[1440px] grid-cols-12 gap-8 px-4 py-8 sm:px-6 sm:py-10 md:px-10 md:py-12 lg:px-16 lg:py-16">
              <div className="col-span-12 lg:col-span-5 flex flex-col justify-center">
                <HeroCopySection />
              </div>
              <div className="col-span-12 lg:col-span-7 flex flex-col items-end gap-6">
                <div className="grid w-full grid-cols-2 gap-4 sm:gap-6">
                  <div className="col-span-2 sm:col-span-1 rounded-3xl bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600 p-8 sm:p-10 text-white shadow-2xl hover:shadow-3xl transition-shadow duration-300 h-80 flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16"></div>
                    <div className="relative z-10">
                      <p className="text-xs sm:text-sm font-bold uppercase tracking-widest opacity-90 mb-3">Poster A4 Template</p>
                      <h3 className="text-2xl sm:text-3xl font-black tracking-tight">Influencer</h3>
                    </div>
                    <div className="relative z-10 flex items-center justify-between pt-4">
                      <div className="flex gap-2">
                        {[...Array(3)].map((_, i) => (
                          <div key={i} className="w-2 h-2 rounded-full bg-white/60"></div>
                        ))}
                      </div>
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>

                  <div className="col-span-2 sm:col-span-1 rounded-3xl bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 p-8 sm:p-10 text-white shadow-2xl hover:shadow-3xl transition-shadow duration-300 h-80 flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16"></div>
                    <div className="relative z-10">
                      <p className="text-xs sm:text-sm font-bold uppercase tracking-widest opacity-90 mb-3">Poster A4 Template</p>
                      <h3 className="text-2xl sm:text-3xl font-black tracking-tight">Influencer</h3>
                    </div>
                    <div className="relative z-10 flex items-center justify-between pt-4">
                      <div className="flex gap-2">
                        {[...Array(3)].map((_, i) => (
                          <div key={i} className="w-2 h-2 rounded-full bg-white/60"></div>
                        ))}
                      </div>
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <Card className="w-full rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
                  <CardContent className="flex flex-col items-start gap-4 px-6 py-5">
                    <h2 className="[font-family:'Poppins',Helvetica] text-base sm:text-lg font-bold tracking-[-0.3px] text-black">
                      Social channels we work with
                    </h2>
                    {socialIcons.map((icon) => (
                      <img
                        key={icon.src}
                        className="relative h-auto w-auto flex-[0_0_auto]"
                        alt={icon.alt}
                        src={icon.src}
                      />
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        </div>
        <section className="relative w-full">
          <div className="pointer-events-none absolute left-[-130px] top-[120px] h-[49px] w-[258px] rotate-[150deg] rounded-[128.89px/24.73px] bg-[#b564f733] blur-[32.5px]" />
          <HeroMediaSection />
        </section>
        <section className="relative w-full">
          <BrandTrustMetricsSection />
        </section>
        <section className="relative w-full">
          <div className="pointer-events-none absolute right-[-60px] top-[40px] h-[49px] w-[258px] rotate-[150deg] rounded-[128.89px/24.73px] bg-[#b564f733] blur-[32.5px]" />
          <CreativeServicesOverviewSection />
        </section>
        <section className="relative w-full">
          <ServiceDeliverablesSection />
        </section>
        <section className="relative w-full">
          <EngagementClipSection />
        </section>
        <section className="relative w-full">
          <VideoShowcaseSection />
        </section>
        <section className="relative w-full">
          <ShortFormInsightSection />
        </section>
        <section className="relative w-full">
          <ClientTestimonialsSection />
        </section>
        <section className="relative w-full">
          <GlobalFooterSection />
        </section>
      </div>
    </main>
  );
};
