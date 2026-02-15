// Utility functions for the frontend
export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString();
}
