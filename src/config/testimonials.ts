export type TestimonialPermissionStatus = "approved" | "pending" | "private";

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role?: string;
  company?: string;
  permissionStatus: TestimonialPermissionStatus;
}

export const testimonials: readonly Testimonial[] = [];
