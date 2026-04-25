import { useState } from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Separator } from "../../../../components/ui/separator";

const featureItems = [
  {
    icon: "/group-1000006045.png",
    title: "Low-cost, high quality",
    description:
      "Most agencies charge way too much. We are a lean team with streamlined workflows and a platform built from the ground up that allows us to charge much less.",
  },
  {
    icon: "/group-1000006045-1.png",
    title: "Full transparency",
    description:
      "Most agencies charge way too much. We are a lean team with streamlined workflows and a platform built from the ground up that allows us to charge much less.",
  },
  {
    icon: "/group-1000006045-2.png",
    title: "Cancel anytime",
    description:
      "We don't believe in locking you into long contracts. You are free to leave us at any time, but you will just want to stay forever.",
  },
];

const planItems = [
  {
    title: "5 Short form video - $99/ 1 week",
    description: "Tailored graphic and video content packages.",
    selected: false,
    popular: false,
  },
  {
    title: "10 Short form video - $99/ 1 week",
    description: "Tailored graphic and video content packages.",
    selected: true,
    popular: true,
    selectedIcon: "/group-1000006045-3.png",
  },
  {
    title: "5 Short form video - $99/ 1 week",
    description: "Tailored graphic and video content packages.",
    selected: false,
    popular: false,
  },
];

export const BrandTrustMetricsSection = (): JSX.Element => {
  const [selectedPlan, setSelectedPlan] = useState(
    planItems.findIndex((item) => item.selected),
  );

  return (
    <section className="relative w-full px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 bg-white">
      <div className="mx-auto flex w-full max-w-[1201px] flex-col items-center gap-12 sm:gap-14 lg:gap-16">
        <header className="flex flex-col items-center gap-5 sm:gap-6 text-center">
          <h2 className="flex flex-wrap items-center justify-center [font-family:'Raleway',Helvetica] text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-[-0.48px] text-black">
            <span className="text-black">All-Inclusive </span>
            <span className="text-[#a554e6] ml-2">Creative Services</span>
          </h2>
          <p className="max-w-[741px] [font-family:'Inter',Helvetica] text-base sm:text-lg font-normal leading-relaxed tracking-[-0.3px] text-gray-600">
            Our fixed monthly rate covers all your creative needs, with
            predictable pricing, no contracts, and unlimited revisions. Explore
            our services to find the perfect solution for your brand&apos;s
            growth!
          </p>
        </header>
        <Card className="w-full rounded-2xl border border-solid border-[#cfd4dc] bg-white shadow-none">
          <CardContent className="flex flex-col items-center gap-12 px-4 py-7 sm:px-6">
            <div className="grid w-full grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_1px_minmax(0,486px)] lg:gap-12">
              <div className="flex flex-col items-start gap-8">
                <div className="flex items-center gap-5">
                  <img className="h-12 w-12" alt="Frame" src="/frame.svg" />
                  <h3 className="flex items-center justify-center [font-family:'Poppins',Helvetica] text-2xl font-medium leading-[29.8px] tracking-[-0.24px] text-baseblack">
                    What We provide ?
                  </h3>
                </div>
                <ul className="flex w-full flex-col items-start gap-6">
                  {featureItems.map((item, index) => (
                    <li
                      key={`${item.title}-${index}`}
                      className="w-full max-w-[498px]"
                    >
                      <article className="flex flex-col gap-2.5">
                        <div className="inline-flex items-center gap-3">
                          <img
                            className="h-[18px] w-[18px]"
                            alt={item.title}
                            src={item.icon}
                          />
                          <h4 className="[font-family:'Poppins',Helvetica] text-lg font-medium leading-[normal] tracking-[0] text-gray-900">
                            {item.title}
                          </h4>
                        </div>
                        <p className="pl-[30px] [font-family:'Poppins',Helvetica] text-sm font-normal leading-[normal] tracking-[0] text-gray-700">
                          {item.description}
                        </p>
                      </article>
                    </li>
                  ))}
                </ul>
              </div>
              <Separator
                orientation="vertical"
                className="hidden h-full min-h-[336px] w-px bg-[#d7dbe2] lg:block"
              />
              <div className="flex flex-col items-start gap-4">
                {planItems.map((plan, index) => {
                  const isSelected = selectedPlan === index;

                  return (
                    <button
                      key={`${plan.title}-${index}`}
                      type="button"
                      onClick={() => setSelectedPlan(index)}
                      className="w-full text-left"
                    >
                      <Card
                        className={`w-full rounded-2xl bg-white shadow-none transition-colors ${
                          isSelected
                            ? "border border-solid border-[#a554e694]"
                            : "border border-solid border-[#cfd4dc]"
                        }`}
                      >
                        <CardContent
                          className={`flex items-center justify-between gap-6 px-6 ${
                            plan.popular ? "pb-2 pt-4" : "py-6"
                          }`}
                        >
                          <div className="flex w-full max-w-[380px] flex-col items-start gap-3">
                            {plan.popular ? (
                              <Badge className="rounded-md bg-gray-600 px-3 py-1 [font-family:'Poppins',Helvetica] text-xs font-normal leading-[normal] tracking-[0] text-basewhite hover:bg-gray-600">
                                Most popular
                              </Badge>
                            ) : null}

                            <div className="flex w-full flex-col items-start gap-3">
                              <h4 className="self-stretch [font-family:'Poppins',Helvetica] text-lg font-medium leading-[44px] tracking-[-0.36px] text-gray-800">
                                {plan.title}
                              </h4>
                              <p className="self-stretch [font-family:'Poppins',Helvetica] text-base font-normal leading-[26.2px] tracking-[0] text-gray-700">
                                {plan.description}
                              </p>
                            </div>
                          </div>
                          {isSelected && plan.selectedIcon ? (
                            <img
                              className="h-[22px] w-[22px] shrink-0"
                              alt="Selected plan"
                              src={plan.selectedIcon}
                            />
                          ) : (
                            <span
                              aria-hidden="true"
                              className="h-[22px] w-[22px] shrink-0 rounded-[11px] border border-solid border-[#98a1b2]"
                            />
                          )}
                        </CardContent>
                      </Card>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="inline-flex items-center gap-7">
              <Button
                type="button"
                className="h-auto rounded-full bg-gradient-to-b from-[#b564f7] to-[#6a2f9b] px-8 py-3 [font-family:'Poppins',Helvetica] text-base sm:text-lg font-semibold tracking-[-0.3px] text-white hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Get started
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
