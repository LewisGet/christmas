export const CONFIG =
{
  layers: [
    { id: 'back', src: 'assets/placeholder-1-back.svg', bloodSrc: 'assets/placeholder-1-back-blood.svg', depth: 10, alt: '夜空遠山' },
    { id: 'mid', src: 'assets/placeholder-2-mid.svg', bloodSrc: 'assets/placeholder-2-mid-blood.svg', depth: 22, alt: '松林小屋' },
    { id: 'front', src: 'assets/placeholder-3-front.svg', bloodSrc: 'assets/placeholder-3-front-blood.svg', depth: 36, alt: '聖誕樹雪人' },
  ],
  moon: { image: 'assets/placeholder-moon-image.svg', depth: 16 },
  stars: { depth: 6 }, // floating white stars, drawn by StarsBlock
  audio: { src: 'assets/placeholder-music.mp3', bloodSrc: 'assets/placeholder-music-blood-reggae.mp3' },
  // fall speeds px/frame: snow slowest, gifts middle, sparks fastest
  speeds: { snow: [0.2, 0.8], gift: [1.2, 1.5], spark: [2.7, 5.9] },
};
