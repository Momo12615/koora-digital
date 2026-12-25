/** Initiales du prénom et du nom de famille. */
export const initials = (name: string) => {
  const words = name.trim().split(/\s+/);
  return [words[0], words.length > 1 ? words[words.length - 1] : ''].map((word) => word.charAt(0).toUpperCase()).join('');
};
