import { LogoIcon } from "./icons";

export function SidebarBrand() {
  return (
    <a href="#" className="flex items-center gap-[11px] px-2 pb-[22px] pt-1">
      <div className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-[12px] bg-gradient-to-br from-[#F8C3A8] to-[#F2937A]">
        <LogoIcon className="text-white" />
      </div>
      <div>
        <div className="font-display text-[17px] font-semibold leading-none text-ink">
          OpenDayCare
        </div>
        <div className="mt-[2px] text-[11.5px] text-subtle">Sala Soles</div>
      </div>
    </a>
  );
}
