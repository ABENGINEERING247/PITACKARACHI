export type CourseDuration =
  | '02 Days Executive Bootcamp'
  | '02 Weeks Intensive'
  | '01 Month Certification';

export type CourseCategoryId =
  | 'ai'
  | 'automation'
  | 'management'
  | 'engineering'
  | 'cadcam'
  | 'digital';

export interface CourseCategoryMeta {
  id: CourseCategoryId;
  label: string;
  shortLabel: string;
  codePrefix: string;
  description: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  categoryId: CourseCategoryId;
  categoryName: string;
  duration: CourseDuration;
  shortDuration: '02 Days' | '02 Weeks' | '01 Month';
  overview: string;
  tools: string;
  audience: string;
}

export type AiToolCategory =
  | 'All'
  | 'LLMs & Assistants'
  | 'Coding & Dev'
  | 'Image & Video'
  | 'Research & Docs'
  | 'Engineering & Productivity';

export interface AiTool {
  id: string;
  name: string;
  category: Exclude<AiToolCategory, 'All'>;
  url: string;
  vendor: string;
  summary: string;
  industrialUseCase: string;
}

export interface RegistrationFormData {
  fullName: string;
  qualification: string;
  courseId: string;
  address: string;
  contactNumber: string;
  email: string;
}
