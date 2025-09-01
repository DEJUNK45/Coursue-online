import type { Course, Mentor } from '@/types';

export const ALL_TAGS = ["UI/UX Design", "Branding", "Front End", "Back End", "Product"];

export const DEMO_COURSES: Course[] = [
  {
    id: 1,
    title: "Beginner's Guide to Becoming a Professional Front‑End Developer",
    tag: "FRONTEND",
    duration: 24,
    mentor: "Leonard Samuel",
    progress: 42,
    watched: false,
    cover: "https://picsum.photos/seed/1/300/200",
  },
  {
    id: 2,
    title: "Optimizing User Experience with the Best UI/UX Design",
    tag: "UI/UX DESIGN",
    duration: 18,
    mentor: "Bayu Salto",
    progress: 64,
    watched: true,
    cover: "https://picsum.photos/seed/2/300/200",
  },
  {
    id: 3,
    title: "Reviving and Refreshing Company Image",
    tag: "BRANDING",
    duration: 15,
    mentor: "Pradhang Sarto",
    progress: 27,
    watched: false,
    cover: "https://picsum.photos/seed/3/300/200",
  },
  {
    id: 4,
    title: "Hands-on Design Systems for Design Engineers",
    tag: "UI/UX DESIGN",
    duration: 21,
    mentor: "Raka Dewantara",
    progress: 83,
    watched: false,
    cover: "https://picsum.photos/seed/4/300/200",
  }
];

export const MENTORS: Mentor[] = [
  { id: 1, name: "Pradhang Sarto", role: "Mentor" },
  { id: 2, name: "Zakir Horizontal", role: "Mentor" },
  { id: 3, name: "Leonardo Samuel", role: "Mentor" },
];
