import type { Post, PostKind } from "../../data/mock/feed";
import { CommentIcon, HeartIcon, ImageIcon, MegaphoneIcon } from "./icons";

const badgeStyles: Record<
  PostKind,
  { label: string; background: string; dot: string; text: string }
> = {
  achievement: {
    label: "LOGRO",
    background: "bg-badge-green-bg",
    dot: "bg-badge-green-dot",
    text: "text-badge-green-dot",
  },
  activity: {
    label: "ACTIVIDAD",
    background: "bg-badge-blue-bg",
    dot: "bg-badge-blue-dot",
    text: "text-badge-blue-dot",
  },
  announcement: {
    label: "ANUNCIO",
    background: "bg-badge-indigo-bg",
    dot: "bg-badge-indigo-dot",
    text: "text-badge-indigo-dot",
  },
};

const avatarStyles: Record<
  PostKind,
  { background: string; text: string }
> = {
  achievement: {
    background: "bg-avatar-blue",
    text: "text-avatar-blue-text",
  },
  activity: {
    background: "bg-avatar-blue",
    text: "text-avatar-blue-text",
  },
  announcement: {
    background: "bg-avatar-indigo",
    text: "text-avatar-indigo-text",
  },
};

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const badge = badgeStyles[post.kind];
  const avatar = avatarStyles[post.kind];

  return (
    <article className="rounded-[20px] border border-line bg-paper px-[22px] py-5 shadow-[0_4px_16px_-12px_rgba(120,90,60,.5)]">
      <div className="mb-[14px] flex items-center gap-3">
        <div
          className={`flex h-11 w-11 flex-none items-center justify-center rounded-full font-display text-[17px] font-semibold ${avatar.background} ${avatar.text}`}
        >
          {post.initials ? (
            post.initials
          ) : (
            <MegaphoneIcon />
          )}
        </div>
        <div className="flex-1">
          <div className="font-display text-[16.5px] font-semibold text-ink">
            {post.author}
          </div>
          <div className="text-[12.5px] text-subtle">
            {post.time} · publicado por vos
          </div>
        </div>
        <div
          className={`flex items-center gap-[7px] rounded-full px-3 py-[6px] ${badge.background}`}
        >
          <span className={`h-2 w-2 rounded-full ${badge.dot}`} />
          <span
            className={`text-[12px] font-extrabold tracking-[0.5px] ${badge.text}`}
          >
            {badge.label}
          </span>
        </div>
      </div>

      <div className="mb-[10px] text-[12.5px] text-subtle">
        Para: {post.audience}
      </div>
      <p className="m-0 text-[15.5px] leading-[1.55] text-body-text">
        {post.body}
      </p>

      {post.photo && (
        <a
          href="#"
          className="mt-[14px] flex h-[200px] flex-col items-center justify-center gap-2 rounded-[16px] border-[1.5px] border-dashed border-photo-border bg-photo-bg text-photo-text"
        >
          <ImageIcon />
          <span className="text-[13.5px]">{post.photo.label}</span>
        </a>
      )}

      <div className="mt-4 flex items-center gap-[18px] border-t border-line-soft pt-[14px]">
        <span className="flex items-center gap-[7px] text-[14px] font-bold text-like">
          <HeartIcon />
          {post.likes}
        </span>
        <a
          href="#"
          className="flex items-center gap-[7px] text-[14px] font-bold text-muted"
        >
          <CommentIcon />
          {post.comments}
        </a>
        <span className="flex-1" />
        <a href="#" className="text-[14px] font-extrabold text-accent-text">
          Editar
        </a>
      </div>
    </article>
  );
}
