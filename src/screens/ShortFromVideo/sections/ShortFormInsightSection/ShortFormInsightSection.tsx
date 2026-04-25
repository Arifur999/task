import { Card, CardContent } from "../../../../components/ui/card";

const storyCards = [
  {
    image: "/placeholder---image-1.png",
    playIcon: "/group-1321314426.png",
    avatar: "/ellipse-2632.svg",
    name: "Safur Hadi",
    role: "Influencer",
  },
  {
    image: "/placeholder---image-2.png",
    playIcon: "/group-1321314426-1.png",
    avatar: "/ellipse-2632.svg",
    name: "Safur Hadi",
    role: "Influencer",
  },
  {
    image: "/placeholder---image-3.png",
    playIcon: "/group-1321314426-2.png",
    avatar: "/ellipse-2632.svg",
    name: "Safur Hadi",
    role: "Influencer",
  },
  {
    image: "/placeholder---image-4.png",
    playIcon: "/group-1321314426-3.png",
    avatar: "/ellipse-2632.svg",
    name: "Safur Hadi",
    role: "Influencer",
  },
];

const largeTestimonials = [
  {
    quoteStart: "/quotations-1.png",
    quoteEnd: "/quotations-1-1.png",
    name: "Andrei Kasyanau",
    role: "CEO at Glorium Technologies",
    rating: "(4.8)",
    text: "Our smart developers build innovative, efficient, and high- performance solutions. efficient, and high- performance solutions. efficient, and high- performance solutions.",
  },
  {
    quoteStart: "/quotations-1-2.png",
    quoteEnd: "/quotations-1-3.png",
    name: "Andrei Kasyanau",
    role: "CEO at Glorium Technologies",
    rating: "(4.8)",
    text: "Our smart developers build innovative, efficient, and high- performance solutions. efficient, and high- performance solutions. efficient, and high- performance solutions.",
  },
];

const smallTestimonials = [
  {
    quoteStart: "/quotations-1-4.png",
    quoteEnd: "/quotations-1-5.png",
    name: "Andrei Kasyanau",
    role: "CEO at Glorium Technologies",
    rating: "(4.8)",
    text: "Our smart developers build innovative, efficient, and high- performance solutions. efficient, and high- performance solutions.",
  },
  {
    quoteStart: "/quotations-1-6.png",
    quoteEnd: "/quotations-1-7.png",
    name: "Andrei Kasyanau",
    role: "CEO at Glorium Technologies",
    rating: "(4.8)",
    text: "Our smart developers build innovative, efficient, and high- performance solutions. efficient, and high- performance solutions.",
  },
  {
    quoteStart: "/quotations-1-8.png",
    quoteEnd: "/quotations-1-9.png",
    name: "Andrei Kasyanau",
    role: "CEO at Glorium Technologies",
    rating: "(4.8)",
    text: "Our smart developers build innovative, efficient, and high- performance solutions. efficient, and high- performance solutions.",
  },
];

export const ShortFormInsightSection = (): JSX.Element => {
  return (
    <section className="w-full px-4 py-12 sm:px-8 sm:py-16 lg:px-[120px] lg:py-20 bg-white">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-12 sm:gap-14 lg:gap-16">
        <header className="relative w-full max-w-[797px] text-center">
          <h2 className="[font-family:'Raleway',Helvetica] text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-[-0.48px] text-black">
            <span className="text-black">Client Stories See What </span>
            <span className="text-[#a554e6]">Our Partners Say</span>
          </h2>
        </header>
        <div className="flex w-full flex-col items-end gap-8">
          <div className="flex w-full flex-col items-start gap-6 xl:flex-row xl:items-center xl:gap-10">
            <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {storyCards.map((card, index) => (
                <article
                  key={`story-card-${index}`}
                  className="relative h-[317px] overflow-hidden rounded-lg"
                >
                  <img
                    className="h-full w-full rounded-lg object-cover"
                    alt="Placeholder image"
                    src={card.image}
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-[73px] px-6">
                    <img
                      className="h-14 w-14"
                      alt="Group"
                      src={card.playIcon}
                    />
                    <div className="flex w-full max-w-[143px] items-center gap-2">
                      <img
                        className="h-10 w-10 object-cover"
                        alt="Ellipse"
                        src={card.avatar}
                      />
                      <div className="flex w-[95px] flex-col items-start gap-1">
                        <p className="[font-family:'Poppins',Helvetica] text-base font-medium leading-4 tracking-[0] text-basewhite">
                          {card.name}
                        </p>
                        <p className="[font-family:'Poppins',Helvetica] text-sm font-normal leading-[19.6px] tracking-[0] text-gray-50">
                          {card.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <aside className="hidden shrink-0 xl:block">
              <img
                className="h-[317px] w-[89px]"
                alt="Placeholder image"
                src="/placeholder---image.png"
              />
            </aside>
          </div>
          <div className="flex w-full flex-col items-center gap-7">
            <div className="grid w-full grid-cols-1 gap-7 xl:grid-cols-2">
              {largeTestimonials.map((testimonial, index) => (
                <Card
                  key={`large-testimonial-${index}`}
                  className="rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <CardContent className="flex flex-col items-start gap-6 px-[37px] py-6">
                    <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-3">
                        <div className="relative h-14 w-[55.07px] bg-[url(/ellipse-419.svg)] bg-cover bg-[50%_50%]">
                          <img
                            className="absolute left-[7px] top-[7px] h-12 w-12 object-cover"
                            alt="Ellipse"
                            src="/ellipse-418.svg"
                          />
                        </div>
                        <div className="flex flex-col items-start gap-2">
                          <p className="[font-family:'Poppins',Helvetica] text-lg font-semibold leading-6 tracking-[0] text-[#1b1d20]">
                            {testimonial.name}
                          </p>
                          <p className="[font-family:'Poppins',Helvetica] text-base font-normal leading-6 tracking-[0] text-gray-700">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 self-start sm:self-auto">
                        <img
                          className="h-6 w-6"
                          alt="Ic round star"
                          src="/ic-round-star.svg"
                        />
                        <span className="[font-family:'Poppins',Helvetica] text-base font-normal leading-6 tracking-[0] text-gray-800">
                          {testimonial.rating}
                        </span>
                      </div>
                    </div>
                    <div className="relative min-h-[139px] w-full">
                      <img
                        className="absolute left-0 top-0 h-8 w-8 rotate-180 opacity-50"
                        alt="Quotations"
                        src={testimonial.quoteStart}
                      />
                      <p className="px-[5px] pt-[34px] [font-family:'Poppins',Helvetica] text-base font-normal leading-6 tracking-[0] text-gray-700">
                        {testimonial.text}
                      </p>
                      <img
                        className="absolute bottom-0 right-0 h-8 w-8 opacity-50"
                        alt="Quotations"
                        src={testimonial.quoteEnd}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {smallTestimonials.map((testimonial, index) => (
                <Card
                  key={`small-testimonial-${index}`}
                  className="rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <CardContent className="flex h-full flex-col items-start gap-6 px-[37px] py-6">
                    <div className="flex items-start gap-3">
                      <div className="relative h-14 w-[55.07px] shrink-0 bg-[url(/ellipse-419.svg)] bg-cover bg-[50%_50%]">
                        <img
                          className="absolute left-[7px] top-[7px] h-12 w-12 object-cover"
                          alt="Ellipse"
                          src="/ellipse-418.svg"
                        />
                      </div>
                      <div className="flex flex-col items-start gap-2">
                        <div className="flex flex-col items-start gap-2">
                          <p className="[font-family:'Poppins',Helvetica] text-lg font-semibold leading-6 tracking-[0] text-[#1b1d20]">
                            {testimonial.name}
                          </p>
                          <p className="[font-family:'Poppins',Helvetica] text-base font-normal leading-6 tracking-[0] text-gray-700">
                            {testimonial.role}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <img
                            className="h-6 w-6"
                            alt="Ic round star"
                            src="/ic-round-star.svg"
                          />
                          <span className="[font-family:'Poppins',Helvetica] text-base font-normal leading-6 tracking-[0] text-gray-800">
                            {testimonial.rating}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="relative min-h-[159px] w-full">
                      <img
                        className="absolute left-0 top-0 h-8 w-8 rotate-180 opacity-50"
                        alt="Quotations"
                        src={testimonial.quoteStart}
                      />
                      <p className="px-[5px] pt-[33px] [font-family:'Poppins',Helvetica] text-base font-normal leading-6 tracking-[0] text-gray-700">
                        {testimonial.text}
                      </p>
                      <img
                        className="absolute bottom-0 right-0 h-8 w-8 opacity-50"
                        alt="Quotations"
                        src={testimonial.quoteEnd}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
