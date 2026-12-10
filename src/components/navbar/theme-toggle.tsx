import Image from "next/image";
import toggleBg from "@/assets/toggle-bg.jpg";
import sun from "@/assets/sun.gif";
import { Button } from "@/components/ui/button";

export default function ThemeToggle() {
  return (
    <Button
      type="button"
      variant="ghost"
      aria-label="Toggle theme"
      className="relative h-7 w-14 shrink-0 overflow-hidden rounded-full border border-white/20 p-0 hover:bg-transparent dark:hover:bg-transparent"
    >
      <Image
        src={toggleBg}
        alt=""
        fill
        sizes="56px"
        className="-scale-x-100 object-cover object-[50%_55%]"
      />

      {/* knob */}
      <span className="absolute left-[30px] top-0.5 size-6 overflow-hidden rounded-full shadow-[0_0_10px_rgba(255,200,100,0.8)]">
        <Image
          src={sun}
          alt=""
          fill
          sizes="24px"
          unoptimized
          className="object-cover"
        />
      </span>
    </Button>
  );
}
