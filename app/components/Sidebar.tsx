import { NavMenu } from "./NavMenu";
import { NewPostButton } from "./NewPostButton";
import { SidebarBrand } from "./SidebarBrand";
import { UserPanel } from "./UserPanel";

export function Sidebar() {
  return (
    <aside className="sticky top-0 flex h-screen w-[248px] flex-none flex-col border-r border-line bg-paper px-4 py-6">
      <SidebarBrand />
      <NewPostButton />
      <NavMenu />
      <UserPanel />
    </aside>
  );
}
