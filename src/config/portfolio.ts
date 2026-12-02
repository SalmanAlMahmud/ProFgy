export type PortfolioPermissionStatus = "approved" | "pending" | "private";

export interface PortfolioMedia {
  type: "image" | "video";
  src: string;
  alt: string;
  caption?: string;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  clientName?: string;
  industry: string;
  summary: string;
  challenge: string;
  brandStrategy: string;
  creativeApproach: string;
  deliverables: string[];
  media: PortfolioMedia[];
  verifiedResults?: string[];
  permissionStatus: PortfolioPermissionStatus;
}

export const portfolioProjects: readonly PortfolioProject[] = [];
