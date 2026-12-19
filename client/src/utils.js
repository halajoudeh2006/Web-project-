// src/utils.js
const idOf = (value) =>
  value && typeof value === "object" ? value._id ?? value.id : value;

// هل المستخدم الحالي هو صاحب الفيلم؟ (للواجهة بس، السيرفر هو الحكم النهائي)
export function isOwner(movie, user) {
  if (!user || !movie) return false;
  const ownerId = idOf(movie.owner);
  return ownerId !== undefined && String(ownerId) === String(idOf(user));
}

export const movieId = (movie) => movie._id ?? movie.id;