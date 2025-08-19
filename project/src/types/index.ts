export interface App {
  id: string;
  name: string;
  description: string;
  logoUrl: string;
  websiteUrl: string;
  apkUrl: string;
  downloadCount: number;
  category: 'latest' | 'trending' | 'popular';
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  uid: string;
  email: string;
  displayName?: string;
}