export const useRuntimeFormatter = (runtime: number): string => {
  if (!runtime || runtime <= 0) return "0 мин";

  const hours = Math.floor(runtime / 60);
  const minutes = runtime % 60;

  const hoursStr = hours > 0 ? `${hours} ч` : "";
  const minutesStr = minutes > 0 ? `${minutes} мин` : "";

  return [hoursStr, minutesStr].filter(Boolean).join(" ");
};
