export const bloomTransition = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
};

export const bloomWithDelay = (delay: number) => ({
  ...bloomTransition,
  transition: { ...bloomTransition.transition, delay },
});
