import type { Publication } from "../types";

export const publications: Publication[] = [
  {
    id: "pub-001",
    slug: "selected-poems",
    title: "Selected Poems",
    subtitle: "A collection of contemporary Indian poetry",
    author: "Sample Author",
    language: "English",
    category: "poetry",
    publishedYear: 2026,
    coverImage: {
      src: "/publications/selected-poems.jpg",
      alt: "Cover of Selected Poems",
    },
    isFeatured: true,
    href: "/publications/selected-poems",
  },

  {
    id: "pub-002",
    slug: "voices-of-india",
    title: "Voices of India",
    subtitle: "Literary voices across generations",
    author: "Sample Author",
    language: "Hindi",
    category: "essays",
    publishedYear: 2025,
    coverImage: {
      src: "/publications/voices-of-india.jpg",
      alt: "Cover of Voices of India",
    },
    isFeatured: true,
    href: "/publications/voices-of-india",
  },

  {
    id: "pub-003",
    slug: "new-indian-fiction",
    title: "New Indian Fiction",
    subtitle: "Contemporary stories from India",
    author: "Sample Author",
    language: "Bengali",
    category: "fiction",
    publishedYear: 2025,
    coverImage: {
      src: "/publications/new-indian-fiction.jpg",
      alt: "Cover of New Indian Fiction",
    },
    isNewRelease: true,
    href: "/publications/new-indian-fiction",
  },

  {
    id: "pub-004",
    slug: "literary-criticism-today",
    title: "Literary Criticism Today",
    subtitle: "Perspectives on Indian literature",
    author: "Sample Author",
    language: "Hindi",
    category: "criticism",
    publishedYear: 2024,
    coverImage: {
      src: "/publications/literary-criticism.jpg",
      alt: "Cover of Literary Criticism Today",
    },
    href: "/publications/literary-criticism-today",
  },

  {
    id: "pub-005",
    slug: "translated-voices",
    title: "Translated Voices",
    subtitle: "Indian literature in translation",
    author: "Sample Author",
    language: "Marathi",
    category: "translation",
    publishedYear: 2024,
    coverImage: {
      src: "/publications/translated-voices.jpg",
      alt: "Cover of Translated Voices",
    },
    isAwardWinner: true,
    href: "/publications/translated-voices",
  },

  {
    id: "pub-006",
    slug: "stories-for-young-readers",
    title: "Stories for Young Readers",
    subtitle: "Literature for children and young readers",
    author: "Sample Author",
    language: "Tamil",
    category: "children",
    publishedYear: 2023,
    coverImage: {
      src: "/publications/stories-young-readers.jpg",
      alt: "Cover of Stories for Young Readers",
    },
    href: "/publications/stories-for-young-readers",
  },

  {
    id: "pub-007",
    slug: "modern-hindi-poetry",
    title: "Modern Hindi Poetry",
    subtitle: "Selected works from modern Hindi poets",
    author: "Sample Author",
    language: "Hindi",
    category: "poetry",
    publishedYear: 2023,
    coverImage: {
      src: "/publications/modern-hindi-poetry.jpg",
      alt: "Cover of Modern Hindi Poetry",
    },
    href: "/publications/modern-hindi-poetry",
  },

  {
    id: "pub-008",
    slug: "indian-literary-thought",
    title: "Indian Literary Thought",
    subtitle: "Essays on literary traditions and ideas",
    author: "Sample Author",
    language: "English",
    category: "essays",
    publishedYear: 2022,
    coverImage: {
      src: "/publications/indian-literary-thought.jpg",
      alt: "Cover of Indian Literary Thought",
    },
    href: "/publications/indian-literary-thought",
  },
];