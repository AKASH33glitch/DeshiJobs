export interface Job {
  id: string;
  title: string;
  titleBn: string;
  company: string;
  companyBn: string;
  location: string;
  locationBn: string;
  district: string;
  division: string;
  salary: string;
  salaryBn: string;
  experience: string;
  experienceBn: string;
  deadline: string;
  postedDate: string;
  vacancies: number;
  jobType: JobType[];
  category: string;
  categoryBn: string;
  industry: string;
  industryBn: string;
  description: string;
  descriptionBn: string;
  requirements: string[];
  requirementsBn: string[];
  responsibilities: string[];
  responsibilitiesBn: string[];
  education: string;
  educationBn: string;
  benefits: string[];
  benefitsBn: string[];
  isHot: boolean;
  isPremium: boolean;
  isNew: boolean;
  isUrgent: boolean;
  isOverseas: boolean;
  isGovt: boolean;
  companyLogo?: string;
  applicationUrl?: string;
  country?: string;
  countryBn?: string;
}

export type JobType =
  | "new"
  | "hot"
  | "deadline"
  | "intern"
  | "contract"
  | "parttime"
  | "overseas"
  | "home"
  | "fresher"
  | "govt"
  | "fulltime";

export interface Category {
  id: string;
  name: string;
  nameBn: string;
  count: number;
  icon?: string;
}

export interface Location {
  id: string;
  name: string;
  nameBn: string;
  count: number;
  districts?: { name: string; nameBn: string; count: number }[];
}

export interface Company {
  id: string;
  name: string;
  nameBn: string;
  logo: string;
  industry: string;
  jobCount: number;
}

export interface QuickLink {
  label: string;
  labelBn: string;
  count: number;
  href: string;
  type: JobType;
  isNew?: boolean;
}

export interface SearchFilters {
  keyword: string;
  location: string;
  category: string;
  experience: string;
}

export type Language = "en" | "bn";
