import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../components/ui/accordion";

const faqItems = [
  {
    question: "What cars do you have in your inventory?",
    answer:
      "Lorem ipsum dolor sit amet consectetur. Integer facilisi sit tortor lobortis amet. Risus vestibulum nec fringilla sed in tincidunt tempus porta. Vulputate ornare vitae turpis mauris.",
    defaultOpen: true,
  },
  {
    question: "What cars do you have in your inventory?",
    answer: "",
    defaultOpen: false,
  },
  {
    question: "What cars do you have in your inventory?",
    answer: "",
    defaultOpen: false,
  },
  {
    question: "What cars do you have in your inventory?",
    answer: "",
    defaultOpen: false,
  },
  {
    question: "What cars do you have in your inventory?",
    answer: "",
    defaultOpen: false,
  },
];

export const ClientTestimonialsSection = (): JSX.Element => {
  return (
    <section className="w-full px-4 py-12 sm:px-6 sm:py-16 md:px-10 lg:px-[120px] lg:py-20 bg-white">
      <div className="mx-auto flex w-full max-w-[1192px] flex-col items-start gap-12 sm:gap-14">
        <header className="flex w-full max-w-[1176px] flex-col items-center justify-center gap-6 sm:gap-7 self-center text-center">
          <h2 className="[font-family:'Raleway',Helvetica] text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-[-0.48px] text-black">
            <span className="text-black">Frequently asked </span>
            <span className="text-[#a554e6]">questions</span>
          </h2>
          <p className="w-full max-w-[1066px] [font-family:'Inter',Helvetica] text-base sm:text-lg font-normal tracking-[-0.3px] text-gray-600 leading-relaxed">
            If you have any questions that aren&#39;t listed below, feel free to
            schedule a demo to speak with someone from our team.
          </p>
        </header>
        <Accordion
          type="single"
          collapsible
          defaultValue="item-0"
          className="flex w-full flex-col gap-4"
        >
          {faqItems.map((item, index) => (
            <AccordionItem
              key={`faq-${index}`}
              value={`item-${index}`}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white px-6 py-0 hover:border-gray-300 transition-colors duration-300"
            >
              <AccordionTrigger className="w-full py-6 text-left hover:no-underline [&>svg]:shrink-0 [&>svg]:text-gray-400">
                <span
                  className={`pr-4 [font-family:'Poppins',Helvetica] text-base sm:text-lg font-semibold tracking-[-0.3px] leading-tight text-black`}
                >
                  {item.question}
                </span>
              </AccordionTrigger>
              {item.answer ? (
                <AccordionContent className="pb-6 pt-0">
                  <p className="max-w-[874px] [font-family:'Poppins',Helvetica] text-sm sm:text-base font-normal tracking-[-0.3px] text-gray-600 leading-relaxed">
                    {item.answer}
                  </p>
                </AccordionContent>
              ) : null}
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
