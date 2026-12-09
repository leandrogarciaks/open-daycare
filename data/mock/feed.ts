export type PostKind = "achievement" | "activity" | "announcement";

export interface Post {
  id: string;
  kind: PostKind;
  author: string;
  initials?: string;
  time: string;
  audience: string;
  body: string;
  likes: number;
  comments: number;
  photo?: { label: string };
}

export interface CurrentUser {
  name: string;
  role: string;
  initials: string;
}

export const currentUser: CurrentUser = {
  name: "Caro Giménez",
  role: "Maestra · Soles",
  initials: "C",
};

export const posts: Post[] = [
  {
    id: "post-achievement-mateo",
    kind: "achievement",
    author: "Mateo",
    initials: "M",
    time: "14:20",
    audience: "familia de Mateo",
    body: "¡Usó el orinal solito por primera vez! Estaba feliz de contárselo a todos. Un gran paso.",
    likes: 3,
    comments: 1,
  },
  {
    id: "post-activity-mateo",
    kind: "activity",
    author: "Mateo",
    initials: "M",
    time: "09:40",
    audience: "familia de Mateo",
    body: "Pintamos con témperas esta mañana. Mateo eligió el azul para todo y se concentró un montón mezclando colores.",
    likes: 5,
    comments: 2,
    photo: { label: "Foto · pintando con témperas" },
  },
  {
    id: "post-announcement-general",
    kind: "announcement",
    author: "Anuncio general",
    time: "07:50",
    audience: "toda la sala",
    body: "El viernes salimos al parque por la mañana. Recuerden mandar gorra y una botellita de agua.",
    likes: 8,
    comments: 0,
  },
];
