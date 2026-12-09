import type { ReactNode } from "react";

interface NavItemProps {
  href: string;
  label: string;
  icon: ReactNode;
  active?: boolean;
}

export function NavItem({ href, label, icon, active = false }: NavItemProps) {
  return (
    <a
      href={href}
      className={`flex items-center gap-3 rounded-[12px] px-3 py-[11px] text-[14.5px] ${
        active
          ? "bg-accent-soft font-extrabold text-active"
          : "font-semibold text-nav"
      }`}
    >
      {icon}
      {label}
    </a>
  );
}
