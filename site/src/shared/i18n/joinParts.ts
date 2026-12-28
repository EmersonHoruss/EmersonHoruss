/** Joins the parts that are not zero: "1 yr 7 mo", "2 yr". */
export const joinParts = (...parts: (string | 0)[]): string => parts.filter(Boolean).join(" ");
