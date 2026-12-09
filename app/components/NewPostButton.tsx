import { PlusIcon } from "./icons";

export function NewPostButton() {
  return (
    <a
      href="#"
      className="mb-[18px] flex w-full items-center justify-center gap-2 rounded-[14px] bg-gradient-to-b from-[#F4977E] to-accent-dark px-3 py-3 text-[14.5px] font-extrabold text-white shadow-[0_8px_18px_-8px_rgba(238,129,100,.75)]"
    >
      <PlusIcon />
      Nueva publicación
    </a>
  );
}
