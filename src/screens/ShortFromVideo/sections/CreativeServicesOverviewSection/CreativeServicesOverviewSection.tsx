import { Card, CardContent } from "../../../../components/ui/card";

const overviewCards = [
  {
    title: "We take raw video and/or premium stock footage",
    icon: "/group-1000006045-4.png",
    image: "/image-2.png",
    description:
      "Share your long-form videos or raw clips with us. Our team will help you choose the best hooks & content from your video. Our team will help you choose the best hooks & content from your video.",
  },
  {
    title: "We structure it for views and watch-time",
    icon: "/group-1000006045-5.png",
    image: "/image-2.png",
    description:
      "Share your long-form videos or raw clips with us. Our team will help you choose the best hooks & content from your video. Our team will help you choose the best hooks & content from your video.",
  },
  {
    title: "We create your unique style and theme",
    icon: "/group-1000006045-6.png",
    image: "/image-2.png",
    description:
      "Share your long-form videos or raw clips with us. Our team will help you choose the best hooks & content from your video. Our team will help you choose the best hooks & content from your video.",
  },
];

const deliverablesRows = [
  [
    {
      title: "Instagram Reels",
      description:
        "Share your long-form videos or raw clips with us. Our team will help you choose the best hooks & content from your video.",
    },
    {
      title: "Tik Tok videos",
      description:
        "Share your long-form videos or raw clips with us. Our team will help you choose the best hooks & content from your video.",
    },
    {
      title: "YouTube shorts",
      description:
        "Share your long-form videos or raw clips with us. Our team will help you choose the best hooks & content from your video.",
    },
  ],
  [
    {
      title: "Instagram Reels",
      description:
        "Share your long-form videos or raw clips with us. Our team will help you choose the best hooks & content from your video.",
    },
    {
      title: "Educational shorts",
      description:
        "Share your long-form videos or raw clips with us. Our team will help you choose the best hooks & content from your video.",
    },
    {
      title: "Instagram Reels",
      description:
        "Share your long-form videos or raw clips with us. Our team will help you choose the best hooks & content from your video.",
    },
  ],
];

export const CreativeServicesOverviewSection = (): JSX.Element => {
  return (
    <section className="relative w-full px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 bg-white">
      <div className="mx-auto flex w-full max-w-[1202px] flex-col items-center gap-12 sm:gap-14 lg:gap-16">
        <header className="w-full">
          <h2 className="text-center [font-family:'Raleway',Helvetica] text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-[-0.48px] text-black">
            <span className="text-black">Turn your raw video into </span>
            <span className="text-[#a554e6]">engaging clip</span>
          </h2>
        </header>
        <div className="flex w-full flex-col items-start gap-12">
          <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-3">
            {overviewCards.map((card) => (
              <Card
                key={card.title}
                className="rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <CardContent className="flex h-full flex-col items-start gap-6 px-6 pb-8 pt-6">
                  <div className="flex min-h-[66px] w-full items-start gap-4">
                    <img
                      className="mt-1 h-6 w-6 shrink-0"
                      alt=""
                      src={card.icon}
                    />
                    <h3 className="[font-family:'Poppins',Helvetica] text-lg sm:text-xl font-bold leading-snug tracking-[-0.3px] text-black">
                      {card.title}
                    </h3>
                  </div>
                  <div className="flex w-full flex-col items-start gap-5">
                    <div
                      className="h-[200px] w-full rounded-xl bg-cover bg-center bg-no-repeat"
                      style={{ backgroundImage: `url(${card.image})` }}
                      aria-hidden="true"
                    />
                    <p className="[font-family:'Poppins',Helvetica] text-sm sm:text-base font-normal leading-relaxed tracking-[-0.3px] text-gray-600">
                      {card.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="flex w-full flex-col items-start gap-7">
            {deliverablesRows.map((row, rowIndex) => (
              <div
                key={`deliverables-row-${rowIndex}`}
                className="grid w-full grid-cols-1 gap-[31px] lg:grid-cols-3"
              >
                {row.map((item, itemIndex) => (
                  <Card
                    key={`${item.title}-${rowIndex}-${itemIndex}`}
                    className="rounded-2xl border border-gray-300 bg-white shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    <CardContent className="flex h-full flex-col items-start gap-4 px-6 py-6">
                      <h3 className="[font-family:'Poppins',Helvetica] text-lg sm:text-xl font-bold leading-snug tracking-[-0.3px] text-black">
                        {item.title}
                      </h3>
                      <p className="[font-family:'Poppins',Helvetica] text-sm sm:text-base font-normal leading-relaxed tracking-[-0.3px] text-gray-600">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
