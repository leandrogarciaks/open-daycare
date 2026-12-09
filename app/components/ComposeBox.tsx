import { currentUser } from "../../data/mock/feed";
import { CameraIcon } from "./icons";

export function ComposeBox() {
  return (
    <a
      href="#"
      className="mb-6 flex items-center gap-[14px] rounded-[18px] border border-line bg-paper px-[18px] py-[14px] shadow-[0_4px_14px_-10px_rgba(120,90,60,.4)]"
    >
      <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-accent font-display text-[16px] font-semibold text-white">
        {currentUser.initials}
      </div>
      <span className="flex-1 text-[15px] text-subtle">
        Compartí un momento…
      </span>
      <span className="flex h-[38px] w-[38px] items-center justify-center rounded-[12px] bg-accent-soft text-[#E0654A]">
        <CameraIcon />
      </span>
    </a>
  );
}
