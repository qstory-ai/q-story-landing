// Mobile images share candidates between the HTML, preload and build output.
export const mobileImages = ['hero', 'hero-2', 'hero-3', 'how', 'how-2', 'how-3', 'report'];
export const mobileWidths = [480, 768, 1200];
export const mobileHeroSizes = 'calc(100vw - 40px)';
export const mobileSrcset = (name) => mobileWidths.map((width) => `/assets/responsive/mobile-${name}-${width}.webp ${width}w`).join(', ');
