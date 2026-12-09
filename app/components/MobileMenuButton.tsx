import { CloseIcon, MenuIcon } from "./icons";

interface MobileMenuButtonProps {
  open: boolean;
  onToggle: () => void;
}

export function MobileMenuButton({ open, onToggle }: MobileMenuButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={open ? "Ocultar menú" : "Mostrar menú"}
      aria-expanded={open}
      className="flex h-10 w-10 flex-none items-center justify-center rounded-[12px] border border-line bg-paper text-ink shadow-[0_4px_14px_-10px_rgba(120,90,60,.4)]"
    >
      {open ? <CloseIcon /> : <MenuIcon />}
    </button>
  );
}
