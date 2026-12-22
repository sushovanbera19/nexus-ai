// SAMPLE IMAGES
//
// No image AI is connected yet, so the Image Generation page shows these eight
// pictures. They were drawn for this project and live in assets/sample-images.

import city from '../../assets/sample-images/city.jpg';
import desert from '../../assets/sample-images/desert.jpg';
import forest from '../../assets/sample-images/forest.jpg';
import mountains from '../../assets/sample-images/mountains.jpg';
import ocean from '../../assets/sample-images/ocean.jpg';
import planet from '../../assets/sample-images/planet.jpg';
import shapes from '../../assets/sample-images/shapes.jpg';
import waves from '../../assets/sample-images/waves.jpg';

const sampleArt = {
    mountains: { source: mountains, words: /mountain|hill|peak|sunrise|mist|valley/i },
    city: { source: city, words: /city|skyline|building|night|street|town|tower/i },
    planet: { source: planet, words: /planet|space|star|galaxy|moon|rocket|sci-?fi/i },
    ocean: { source: ocean, words: /ocean|sea|beach|boat|ship|sunset|lake|water|river/i },
    forest: { source: forest, words: /forest|tree|jungle|wood|green|fog|nature|garden/i },
    waves: { source: waves, words: /abstract|wave|gradient|colou?r|flow|music|wallpaper/i },
    desert: { source: desert, words: /desert|sand|dune|cactus|camel|hot|dry/i },
    shapes: { source: shapes, words: /shape|pattern|geometr|poster|logo|minimal|retro|tile/i },
};

const artIds = Object.keys(sampleArt);

export const getArtSource = (artId) =>
    (sampleArt[artId] || sampleArt.waves).source;

// Picks the pictures that fit the words best, then fills up with others
export const sampleArtFor = ({ prompt, count }) => {
    const matching = artIds.filter((artId) => sampleArt[artId].words.test(prompt));
    const others = artIds.filter((artId) => !matching.includes(artId));
    const start = prompt.length % others.length;

    return [
        ...matching,
        ...others.slice(start),
        ...others.slice(0, start),
    ].slice(0, count);
};
