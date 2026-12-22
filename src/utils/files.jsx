import { Platform } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';

import { getArtSource } from '../data/sampleImages';
import { createId } from './format';

export const MAX_FILES = 5;

const MAX_SIZE = 10 * 1024 * 1024;

export const fileExtension = (name) => {
    const parts = name.split('.');

    return parts.length > 1 ? parts.pop().toLowerCase() : '';
};

// Picks an icon that fits the kind of file
export const fileIcon = ({ name, mimeType = '' }) => {
    const extension = fileExtension(name);

    if (mimeType.startsWith('image/')) {
        return 'image';
    }

    if (mimeType.startsWith('video/')) {
        return 'film';
    }

    if (mimeType.startsWith('audio/')) {
        return 'music';
    }

    if (['csv', 'xls', 'xlsx', 'ods'].includes(extension)) {
        return 'file-spreadsheet';
    }

    if (['js', 'jsx', 'ts', 'tsx', 'py', 'java', 'html', 'css', 'json', 'php', 'sql'].includes(extension)) {
        return 'file-code';
    }

    if (['zip', 'rar', '7z'].includes(extension)) {
        return 'file-archive';
    }

    return 'file-text';
};

// ---------- Pictures ----------

const PREVIEW_SIZE = 320;

// A small copy of a picture. The browser forgets the real file after a
// reload, the small copy is saved with the message.
const makePreview = (uri) => new Promise((resolve) => {
    const picture = new window.Image();

    picture.onload = () => {
        const scale = Math.min(PREVIEW_SIZE / Math.max(picture.width, picture.height), 1);
        const canvas = document.createElement('canvas');

        canvas.width = Math.max(Math.round(picture.width * scale), 1);
        canvas.height = Math.max(Math.round(picture.height * scale), 1);

        const context = canvas.getContext('2d');

        // JPEG has no see-through parts, so they become white
        context.fillStyle = '#FFFFFF';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(picture, 0, 0, canvas.width, canvas.height);

        resolve(canvas.toDataURL('image/jpeg', 0.75));
    };

    // Some kinds of pictures cannot be shown by the browser: use an icon
    picture.onerror = () => resolve(null);
    picture.src = uri;
});

// What <Image source> needs, or null when there is no picture to show
export const attachmentImage = ({ artId, preview }) => {
    if (artId) {
        return getArtSource(artId);
    }

    return preview ? { uri: preview } : null;
};

// ---------- Choosing files ----------

// Turns what a picker gives into attachments, and skips files that are too big
const toFiles = async (assets) => {
    const allowed = assets.filter((asset) => (asset.size || 0) <= MAX_SIZE);

    const files = await Promise.all(allowed.map(async (asset) => {
        const mimeType = asset.mimeType || '';
        const isImage = mimeType.startsWith('image/');
        const picture = Platform.OS === 'web' ? makePreview : (uri) => uri;

        return {
            id: createId(),
            name: asset.name,
            size: asset.size,
            mimeType,
            uri: asset.uri,
            preview: isImage ? await picture(asset.uri) : null,
        };
    }));

    return {
        files,
        problem: allowed.length < assets.length ? 'Files can be up to 10 MB each.' : null,
    };
};

const nothing = { files: [], problem: null };

// Opens the file window of the phone or computer.
// Returns { files, problem }. The files stay on this device.
export const pickFiles = async ({ multiple = true, type = '*/*' } = {}) => {
    try {
        const result = await DocumentPicker.getDocumentAsync({
            type,
            multiple,
            base64: false,
            copyToCacheDirectory: true,
        });

        return result.canceled ? nothing : await toFiles(result.assets);
    } catch {
        return { files: [], problem: 'The file could not be opened.' };
    }
};

// Photos from the gallery or the camera have other names for the same things
const photosToFiles = (result) => {
    if (result.canceled) {
        return nothing;
    }

    return toFiles(result.assets.map((asset, index) => ({
        name: asset.fileName || `Photo ${index + 1}.jpg`,
        size: asset.fileSize,
        mimeType: asset.mimeType || 'image/jpeg',
        uri: asset.uri,
    })));
};

// Phones open the photo gallery, browsers a file window with only pictures
export const pickPhotos = async ({ limit }) => {
    if (Platform.OS === 'web') {
        return pickFiles({ type: 'image/*' });
    }

    try {
        return await photosToFiles(await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsMultipleSelection: limit > 1,
            selectionLimit: limit,
            quality: 0.8,
        }));
    } catch {
        return { files: [], problem: 'The photos could not be opened.' };
    }
};

export const takePhoto = async () => {
    try {
        const permission = await ImagePicker.requestCameraPermissionsAsync();

        if (!permission.granted) {
            return { files: [], problem: 'Allow the camera in the settings of your phone first.' };
        }

        return await photosToFiles(await ImagePicker.launchCameraAsync({
            mediaTypes: ['images'],
            quality: 0.8,
        }));
    } catch {
        return { files: [], problem: 'The camera could not be opened.' };
    }
};

// Files that were dragged or pasted in the browser
export const browserFilesToFiles = (browserFiles) =>
    toFiles(browserFiles.map((file) => ({
        name: file.name,
        size: file.size,
        mimeType: file.type,
        uri: URL.createObjectURL(file),
    })));

// ---------- Things from the app as attachments ----------

export const documentToFile = (document) => ({
    id: `document-${document.id}`,
    name: document.name,
    size: document.size,
    mimeType: document.mimeType || '',
});

export const noteToFile = (note) => ({
    id: `note-${note.id}`,
    name: note.title || 'Untitled note',
    detail: 'Note',
    mimeType: 'text/markdown',
});

// "picture" is a data: address that holds the whole drawing
export const sketchToFile = (picture) => ({
    id: createId(),
    name: 'Sketch.png',
    size: Math.round((picture.length - picture.indexOf(',') - 1) * 0.75),
    mimeType: 'image/png',
    preview: picture,
});

export const pictureToFile = (image) => ({
    id: `picture-${image.id}`,
    name: image.prompt,
    detail: 'Picture from Nexus AI',
    mimeType: 'image/jpeg',
    artId: image.artId,
});

// ---------- Reading text files ----------

const TEXT_FILES = ['txt', 'md', 'markdown', 'csv', 'json', 'log', 'html', 'css', 'js', 'jsx', 'py'];

const MAX_TEXT = 100000;
const MAX_SECTIONS = 60;
const PART_LENGTH = 700;

// Splits a long text into parts with a title.
// Lines that start with # become titles, other texts get "Part 1", "Part 2"...
export const splitIntoSections = (text) => {
    const clean = text.replace(/\r\n?/g, '\n').trim();

    if (clean === '') {
        return [];
    }

    const chapters = clean.split(/^(?=#{1,6}\s)/m).map((chapter) => chapter.trim());

    if (chapters.length > 1) {
        return chapters
            .map((chapter) => {
                const [firstLine, ...otherLines] = chapter.split('\n');

                return /^#{1,6}\s/.test(firstLine)
                    ? {
                        title: firstLine.replace(/^#+\s*/, '').trim(),
                        text: otherLines.join('\n').trim(),
                    }
                    : { title: 'Start', text: chapter };
            })
            .filter((section) => section.text !== '')
            .slice(0, MAX_SECTIONS);
    }

    const sections = [];

    clean.split(/\n\s*\n/).forEach((paragraph) => {
        const last = sections[sections.length - 1];

        if (last && last.text.length + paragraph.length < PART_LENGTH) {
            last.text += `\n\n${paragraph.trim()}`;
        } else {
            sections.push({ title: `Part ${sections.length + 1}`, text: paragraph.trim() });
        }
    });

    return sections.slice(0, MAX_SECTIONS);
};

// Reads a text file on this device. PDF and Word files need a backend,
// so they give an empty list.
export const readSections = async (file) => {
    const isText = TEXT_FILES.includes(fileExtension(file.name))
        || file.mimeType.startsWith('text/');

    if (!isText) {
        return [];
    }

    try {
        const response = await fetch(file.uri);
        const text = await response.text();

        return splitIntoSections(text.slice(0, MAX_TEXT));
    } catch {
        return [];
    }
};
