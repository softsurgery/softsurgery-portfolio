export * from "./server-types";
export * from "./tempo-types";

export type ProjectStatus =
  | "PLANNING"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "ON_HOLD"
  | "CANCELLED";

export type ArticleStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export type MessageStatus = "NEW" | "READ" | "ARCHIVED";

export type SkillLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED" | "EXPERT";

export type UserRole = "ADMIN" | "EDITOR" | "USER";

export interface User {
  id: string;
  email: string;
  password: string;
  role: UserRole;
  description: string | null;
  isActive: boolean;
  profile?: UserProfile | null;
  projects?: Project[];
  articles?: Article[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export interface UserProfile {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  bio: string | null;
  avatarUrl: string | null;
  user?: User;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export interface SkillCategory {
  id: string;
  name: string;
  slug: string;
  skills?: Skill[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export interface Skill {
  id: string;
  label: string;
  slug: string;
  categoryId: string;
  category?: SkillCategory;
  hidden: boolean;
  projects?: ProjectSkill[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  enrollmentDate: Date;
  status: ProjectStatus;
  organization: string;
  coverImageUrl: string | null;
  links: JsonValue | null;
  skills?: ProjectSkill[];
  ownerId: string;
  owner?: User;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export interface ProjectSkill {
  id: string;
  projectId: string;
  skillId: string;
  level: SkillLevel | null;
  priority: number | null;
  project?: Project;
  skill?: Skill;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  content: string;
  readTime: number;
  coverImage: string | null;
  status: ArticleStatus;
  tags?: Tag[];
  authorId: string;
  author?: User;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  articles?: Article[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export interface Messages {
  id: string;
  name: string;
  email: string;
  subject: string;
  content: string;
  status: MessageStatus;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export interface DataStoreEntity {
  id: string;
  name: string;
  data: JsonValue;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

type JsonValue =
  | string
  | number
  | boolean
  | { [key in string]?: JsonValue }
  | Array<JsonValue>
  | null;
