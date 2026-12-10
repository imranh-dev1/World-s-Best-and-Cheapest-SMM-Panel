import {
  ArrowUpRight,
  ClipboardList,
  Cog,
  PackageCheck,
  Ticket,
  Users,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type Stat = {
  icon: LucideIcon;
  label: string;
  value: string;
  glow: "right" | "left";
};

const stats: Stat[] = [
  {
    icon: UsersRound,
    label: "Total Active Users",
    value: "13,485",
    glow: "right",
  },
  { icon: Cog, label: "Total Services", value: "4,298", glow: "left" },
  { icon: Users, label: "Total Users", value: "13,590", glow: "right" },
  {
    icon: ClipboardList,
    label: "Total Orders",
    value: "13,90,199",
    glow: "left",
  },
  {
    icon: PackageCheck,
    label: "Total Completed Orders",
    value: "11,09,869",
    glow: "right",
  },
  { icon: Ticket, label: "Total Ticket", value: "10,561", glow: "left" },
];

const glowClass = {
  right:
    "bg-[linear-gradient(to_bottom_right,#1F1B1B_0%,#1F1B1B_58%,#8F4A12_100%)]",
  left: "bg-[linear-gradient(to_bottom_left,#1F1B1B_0%,#1F1B1B_58%,#8F4A12_100%)]",
};

export default function StatsSection() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-black py-20">
      {/* Left blur (Star_3) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-0 -z-10 h-[770px] w-[576px] bg-[url('/images/star-3.png')] bg-[length:100%_100%] bg-no-repeat max-lg:w-[240px]"
      />
      {/* Right blur (Star_2_2x) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 -z-10 h-[770px] w-[576px] bg-[url('/images/star-2-2x.png')] bg-[length:100%_100%] bg-no-repeat max-lg:w-[240px]"
      />

      <div className="mx-auto max-w-[1408px] px-6 xl:px-0">
        <div className="flex flex-wrap justify-center gap-6">
          {stats.map(({ icon: Icon, label, value, glow }) => (
            <div
              key={label}
              className="h-[194px] w-full rounded-[20px] border-2 border-[#3B2A20]/70 p-0.5 sm:w-[calc(50%-12px)] lg:w-[calc((100%-72px)/4)]"
            >
              <div
                className={`flex h-full w-full flex-col items-center justify-center rounded-2xl border border-[#3B2A20] ${glowClass[glow]}`}
              >
                <Icon
                  className="size-[50px] text-[#FF7A2B]"
                  strokeWidth={1.25}
                />
                <p className="mt-6 text-sm font-medium leading-5 text-white">
                  {label}
                </p>
                <p className="mt-1 text-[30px] font-medium leading-9 text-[#FF7A2B]">
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-[58px] flex justify-center">
          <Button
            size="lg"
            className="h-14 min-w-[280px] gap-2 rounded-xl border border-[#FF9A5B]/50 bg-gradient-to-b from-[#FF7A2B] to-[#E8620F] px-6 font-semibold text-white shadow-[0_0_30px_rgba(255,122,43,0.45)] hover:from-[#FF8A44] hover:to-[#F06A14]"
          >
            Starting Prices
            <ArrowUpRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
