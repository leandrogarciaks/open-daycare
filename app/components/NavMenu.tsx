import { BellIcon, HomeIcon, KidsIcon, UserIcon } from "./icons";
import { NavItem } from "./NavItem";

export function NavMenu() {
  return (
    <nav className="flex flex-1 flex-col gap-1">
      <NavItem href="#" label="Feed" icon={<HomeIcon />} active />
      <NavItem href="#" label="Niños" icon={<KidsIcon />} />
      <NavItem href="#" label="Avisos" icon={<BellIcon />} />
      <NavItem href="#" label="Mi cuenta" icon={<UserIcon />} />
    </nav>
  );
}
