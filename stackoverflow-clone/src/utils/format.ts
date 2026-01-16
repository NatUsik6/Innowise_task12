export const formatRating = (rating: number | undefined | null): string => {
  if (rating === undefined || rating === null) return "0";
  return Number(rating).toFixed(2);
};