import { Card, CardContent } from "../../../../components/ui/card";

const featuredLogos = [
  {
    type: "images",
    widthClass: "w-[170px]",
    markSrc: "/logomark-1.svg",
    markAlt: "Boltshift logomark",
    markClass: "absolute left-0 top-[4.17%] h-[91.67%] w-[25.88%]",
    typeSrc: "/logotype-4.svg",
    typeAlt: "Boltshift logotype",
    typeClass: "absolute left-[32.58%] top-[26.02%] h-[45.50%] w-[66.99%]",
  },
  {
    type: "images",
    widthClass: "w-[167px]",
    markSrc: "/logomark-2.svg",
    markAlt: "Lightbox logomark",
    markClass: "absolute left-0 top-[4.17%] h-[91.67%] w-[22.75%]",
    typeSrc: "/logotype.svg",
    typeAlt: "Lightbox logotype",
    typeClass: "absolute left-[30.34%] top-[25.59%] h-[60.53%] w-[69.48%]",
  },
  {
    type: "images",
    widthClass: "w-[198px]",
    markSrc: "/logomark-4.svg",
    markAlt: "FeatherDev logomark",
    markClass: "absolute left-0 top-[4.17%] h-[91.67%] w-[22.22%]",
    typeSrc: "/logotype-1.svg",
    typeAlt: "FeatherDev logotype",
    typeClass: "absolute left-[27.24%] top-[29.18%] h-[42.41%] w-[72.68%]",
  },
  {
    type: "custom",
    widthClass: "w-[166px]",
    typeSrc: "/logotype-3.svg",
    typeAlt: "Spherule logotype",
    typeClass: "absolute left-[32.96%] top-[25.65%] h-[57.94%] w-[66.81%]",
  },
  {
    type: "images",
    widthClass: "w-[197px]",
    markSrc: "/logomark.svg",
    markAlt: "GlobalBank logomark",
    markClass: "absolute left-0 top-[4.17%] h-[91.67%] w-[22.34%]",
    typeSrc: "/logotype-5.svg",
    typeAlt: "GlobalBank logotype",
    typeClass: "absolute left-[26.91%] top-[25.65%] h-[45.69%] w-[72.87%]",
  },
  {
    type: "images",
    widthClass: "w-[182px]",
    markSrc: "/logomark-3.svg",
    markAlt: "Nietzsche logomark",
    markClass: "absolute left-0 top-[4.17%] h-[91.67%] w-[24.18%]",
    typeSrc: "/logotype-2.svg",
    typeAlt: "Nietzsche logotype",
    typeClass: "absolute left-[30.57%] top-[27.08%] h-[44.13%] w-[69.43%]",
  },
];

export const HeroMediaSection = (): JSX.Element => {
  return (
    <section className="w-full bg-white px-4 py-12 sm:px-8 sm:py-16 md:px-[48px] lg:px-[64px] lg:py-20 xl:px-[123px]">
      <div className="mx-auto w-full max-w-[1440px]">
        <Card className="h-auto w-full rounded-none border-0 bg-white shadow-none">
          <CardContent className="flex flex-col gap-8 sm:gap-10 px-0 py-0 lg:flex-row lg:items-center lg:gap-[56px] xl:gap-[72px]">
            <header className="flex w-full max-w-[260px] flex-col items-start gap-2">
              <h2 className="self-stretch [font-family:'Raleway',Helvetica] text-4xl sm:text-5xl font-bold leading-tight tracking-[-0.48px] text-black">
                50+
              </h2>
              <p className="[font-family:'Poppins',Helvetica] text-lg sm:text-xl font-normal leading-snug tracking-[-0.3px] text-gray-600">
                Our clients are featured in
              </p>
            </header>
            <img
              className="hidden h-[130px] w-px shrink-0 lg:block"
              alt="Divider line"
              src="/line-1-1.svg"
            />
            <nav
              aria-label="Featured client logos"
              className="grid w-full grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between lg:gap-8"
            >
              {featuredLogos.map((logo, index) => (
                <div
                  key={`featured-logo-${index}`}
                  className={`relative h-12 ${logo.widthClass} max-w-full`}
                >
                  {logo.type === "images" && logo.markSrc && (
                    <img
                      className={logo.markClass}
                      alt={logo.markAlt}
                      src={logo.markSrc}
                    />
                  )}

                  {logo.type === "custom" && (
                    <div className="absolute left-0 top-[4.17%] h-[91.67%] w-[26.51%] rounded-[22px] border-[3px] border-solid border-[#000000]">
                      <div className="absolute left-[20.45%] top-0 h-full w-[59.09%] rotate-45 rounded-[13px/22px] border-[3px] border-solid border-[#000000]" />
                      <div className="absolute left-[20.45%] top-0 h-full w-[59.09%] -rotate-45 rounded-[13px/22px] border-[3px] border-solid border-[#000000]" />
                    </div>
                  )}

                  <img
                    className={logo.typeClass}
                    alt={logo.typeAlt}
                    src={logo.typeSrc}
                  />
                </div>
              ))}
            </nav>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
