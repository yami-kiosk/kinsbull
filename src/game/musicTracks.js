export const MUSIC_TRACKS = Array.from({ length: 15 }, (_, i) => {
  const num = i + 1;
  return {
    id: num,
    name: `goofy${num}.mp3`,
    src: `/music/goofy${num}.mp3`,
  };
});
