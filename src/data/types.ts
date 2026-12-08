export type CourseType = "پایه" | "اصلی" | "تخصصی" | "اختیاری" | "الزامی" | "سمینار/رساله";

export interface Resource {
  title: string;
  authors: string;
  year?: string;
  note?: string;
  kind: "کتاب" | "مقاله" | "کتاب فارسی" | "استاندارد" | "ابزار";
}

export interface KeyTerm {
  en: string;
  fa: string;
}

export interface Course {
  id: string;
  fa: string;
  en: string;
  credits: number;
  type: CourseType;
  summary: string;
  outcomes: string[];
  terms: KeyTerm[];
  resources: Resource[];
  biRelevance?: 1 | 2 | 3; // میزان ارتباط با هوشمندی کسب‌وکار
}

export interface Track {
  id: string;
  fa: string;
  en: string;
  description: string;
  emphasis?: boolean;
  courses: Course[];
}

export interface Stage {
  id: string;
  fa: string;
  en: string;
  duration: string;
  credits: string;
  tagline: string;
  description: string;
  milestones: string[];
  coreCourses: Course[];
  tracks?: Track[];
}
