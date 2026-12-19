// Both the static consent UI and the browser loader use the same build setting.
const id = import.meta.env.PUBLIC_GA_MEASUREMENT_ID?.trim();
export const analyticsId = id && /^G-[A-Z0-9]+$/.test(id) && !/^G-X+$/.test(id) ? id : null;
