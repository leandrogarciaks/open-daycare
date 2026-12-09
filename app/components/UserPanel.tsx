import { currentUser } from "../../data/mock/feed";
import { LogoutIcon } from "./icons";

export function UserPanel() {
  return (
    <div className="mt-[10px] border-t border-line pt-[14px]">
      <div className="flex items-center gap-[11px] px-2 py-[6px]">
        <div className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-full bg-accent font-display text-[16px] font-semibold text-white">
          {currentUser.initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[14px] font-extrabold text-ink">
            {currentUser.name}
          </div>
          <div className="text-[12px] text-subtle">{currentUser.role}</div>
        </div>
        <a
          href="#"
          title="Cerrar sesión"
          className="flex h-8 w-8 flex-none items-center justify-center rounded-[10px] bg-cream text-muted"
        >
          <LogoutIcon />
        </a>
      </div>
    </div>
  );
}
