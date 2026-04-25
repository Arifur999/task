import { ChevronDown as ChevronDownIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../../../../components/ui/navigation-menu";

const navItems = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#", hasDropdown: true },
  { label: "Portfolio", href: "#" },
  { label: "Reviews", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "White level", href: "#" },
];

const actionItems = [
  {
    label: "Log in",
    variant: "outline" as const,
    className:
      "h-auto rounded-3xl border-[#cfd4dc] bg-transparent px-[27px] py-2 [font-family:'Nunito',Helvetica] text-lg font-medium leading-[28.8px] text-baseblack hover:bg-transparent hover:text-baseblack",
  },
  {
    label: "Book a demo",
    variant: "outline" as const,
    className:
      "h-auto rounded-3xl border-[#a657e7] bg-transparent px-[27px] py-2 [font-family:'Nunito',Helvetica] text-lg font-medium leading-[28.8px] text-[#a657e7] hover:bg-transparent hover:text-[#a657e7]",
  },
];

export const PrimaryNavigationSection = (): JSX.Element => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white px-4 py-3 sm:px-6 md:py-4 shadow-sm">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6">
        <a href="#" aria-label="Home" className="shrink-0">
          <img
            className="h-[68px] w-[89.55px] object-cover"
            alt="Logo"
            src="/logo.png"
          />
        </a>
        <NavigationMenu className="hidden max-w-none md:flex">
          <NavigationMenuList className="flex items-center gap-8">
            {navItems.map((item) => (
              <NavigationMenuItem key={item.label}>
                <NavigationMenuLink
                  href={item.href}
                  className="group inline-flex items-center gap-1 whitespace-nowrap bg-transparent p-0 [font-family:'Poppins',Helvetica] text-lg font-normal leading-[28.8px] text-gray-700 transition-colors hover:bg-transparent hover:text-gray-900 focus:bg-transparent"
                >
                  <span>{item.label}</span>
                  {item.hasDropdown ? (
                    <ChevronDownIcon className="h-4 w-4" />
                  ) : null}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <div className="hidden items-center gap-3 md:flex">
          {actionItems.map((item) => (
            <Button
              key={item.label}
              variant={item.variant}
              className={item.className}
            >
              {item.label}
            </Button>
          ))}
        </div>
      </div>
    </header>
  );
};
