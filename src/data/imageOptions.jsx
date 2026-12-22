// Choices on the Image Generation page

export const imageStyles = ['Illustration', 'Digital art', 'Photo', 'Watercolour', '3D'];

export const imageShapes = [
    { id: 'square', title: 'Square', icon: 'square', ratio: 1 },
    { id: 'landscape', title: 'Landscape', icon: 'rectangle-horizontal', ratio: 4 / 3 },
    { id: 'portrait', title: 'Portrait', icon: 'rectangle-vertical', ratio: 3 / 4 },
];

export const imageCounts = [1, 2, 3, 4].map((count) => ({
    id: count,
    title: String(count),
}));

// Used by the "Surprise me" button
export const imageIdeas = [
    'A small sailing boat at sunset',
    'Pine forest in the morning fog',
    'A cactus in a wide sand desert',
    'Colourful abstract waves for a wallpaper',
    'Retro poster with simple shapes',
    'A ringed planet above a field of stars',
];
