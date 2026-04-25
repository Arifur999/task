import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const deliverables = [
  {
    title: "Health & Wealth",
    image: "/image-container-4.png",
  },
  {
    title: "Financial services",
    image: "/image-container-5.png",
  },
  {
    title: "Real estate",
    image: "/image-container-6.png",
  },
  {
    title: "Home services",
    image: "/image-container-7.png",
  },
];

export const ServiceDeliverablesSection = (): JSX.Element => {
  return (
    <section className="relative w-full px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 bg-white">
      <div className="mx-auto flex w-full max-w-[1221px] flex-col items-start gap-10 sm:gap-12 lg:gap-14">
        <header className="flex w-full flex-col items-start gap-2">
          <h2 className="[font-family:'Raleway',Helvetica] text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-[-0.48px] text-black">
            <span>Videos For </span>
            <span className="text-[#a554e6]">business</span>
          </h2>
        </header>
        <div className="relative w-full">
          <div className="grid w-full grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {deliverables.map((item) => (
              <article
                key={item.title}
                className="flex h-full flex-col items-center gap-4 sm:gap-5"
              >
                <Card className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white p-0 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <CardContent className="p-0">
                    <img
                      className="h-auto w-full object-cover aspect-square"
                      alt={item.title}
                      src={item.image}
                    />
                  </CardContent>
                </Card>
                <h3 className="[font-family:'Poppins',Helvetica] w-full text-center text-base sm:text-lg font-semibold tracking-[-0.3px] text-black leading-snug">
                  {item.title}
                </h3>
              </article>
            ))}
          </div>
          <Button
            type="button"
            variant="ghost"
            className="absolute right-[-12px] top-1/2 hidden h-auto -translate-y-[62px] rounded-full p-0 lg:flex"
          >
            <img
              className="h-[72px] w-[72px]"
              alt="Group"
              src="/group-1321314469-1.png"
            />
          </Button>
        </div>
      </div>
    </section>
  );
};
