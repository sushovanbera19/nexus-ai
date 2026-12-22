// THE PRETEND BACKEND
//
// This is the only file that acts like a server. Every page and button goes
// through the functions below, so later you only change this file:
//
//   loadCollection   ->  GET  /api/prompts, /api/notes, ...
//   saveCollection   ->  PUT  /api/prompts, /api/notes, ...
//   streamReply      ->  POST /api/chat (text that arrives bit by bit)
//   generateImages   ->  POST /api/images
//
// Today nothing leaves the device: data comes from src/data/sampleData.jsx
// and changes are kept on this device only.

import sampleData from '../data/sampleData';
import { sampleArtFor } from '../data/sampleImages';
import { pickDocumentReply, pickSampleReply } from '../data/sampleReplies';
import { createId, now } from '../utils/format';
import { readStorage, removeStorage, writeStorage } from './storage';

// Short waits, so the loading states can be seen the way they will look later
const LOADING_TIME = 450;
const THINKING_TIME = 700;
const WORDS_EVERY = 35;
const IMAGE_TIME = 2400;

const wait = (time) => new Promise((resolve) => {
    setTimeout(resolve, time);
});

// ---------- Saved data ----------

export const loadCollection = async (name) => {
    const [saved] = await Promise.all([
        readStorage(name),
        wait(LOADING_TIME),
    ]);

    const sample = sampleData[name]();

    if (saved === null) {
        return sample;
    }

    // The models come from us. Only "on or off" is the choice of the user.
    if (name === 'models') {
        return sample.map((model) => {
            const old = saved.find((item) => item.id === model.id);
            return old ? { ...model, isEnabled: old.isEnabled } : model;
        });
    }

    // Lists are used as they are. For settings, new options may have been
    // added since the last visit, so the missing ones are filled in.
    return Array.isArray(sample) ? saved : { ...sample, ...saved };
};

export const saveCollection = (name, value) => writeStorage(name, value);

// Forgets every change and goes back to the sample data
export const resetCollections = async () => {
    const names = Object.keys(sampleData);
    await removeStorage(names);

    return Object.fromEntries(
        names.map((name) => [name, sampleData[name]()])
    );
};

// ---------- Replies ----------

// Writes a text a few words at a time, like a real AI model.
// Returns a function that stops it.
const writeSlowly = ({ text, onText, onFinish }) => {
    const words = text.split(/(?<=\s)/);
    let position = 0;
    let timer = null;

    const writeNext = () => {
        position += 2;
        onText(words.slice(0, position).join(''));

        if (position >= words.length) {
            onFinish();
            return;
        }

        timer = setTimeout(writeNext, WORDS_EVERY);
    };

    timer = setTimeout(writeNext, THINKING_TIME);

    return () => clearTimeout(timer);
};

export const streamReply = ({
    question,
    attachments,
    tool,
    agentName,
    length,
    variation,
    onText,
    onFinish,
}) => writeSlowly({
    text: pickSampleReply({ question, attachments, tool, agentName, length, variation }),
    onText,
    onFinish: () => {
        if (tool === 'image') {
            const artIds = sampleArtFor({ prompt: question, count: 8 });

            onFinish({ artId: artIds[variation % artIds.length] });
        } else {
            onFinish();
        }
    },
});

export const streamDocumentReply = ({ document, question, onText, onFinish }) =>
    writeSlowly({
        text: pickDocumentReply({ document, question }),
        onText,
        onFinish,
    });

// ---------- Images ----------

// Returns a function that cancels the request
export const generateImages = ({ prompt, style, shape, count, onFinish }) => {
    const timer = setTimeout(() => {
        const artIds = sampleArtFor({ prompt, count });

        onFinish(artIds.map((artId) => ({
            id: createId(),
            artId,
            prompt,
            style,
            shape,
            createdAt: now(),
        })));
    }, IMAGE_TIME);

    return () => clearTimeout(timer);
};
