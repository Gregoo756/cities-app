export type City = {
  id: number;
  name: string;
  slug: string;
  country: string;
  continent: string;
  /** Approximate daily cost of stay for one person, in PLN */
  dailyCost: number;
  description: string;
};

export type SortOption = "default" | "name-asc" | "cost-asc" | "cost-desc";
