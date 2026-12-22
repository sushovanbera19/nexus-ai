# Nexus AI: notes for developers

Read this before you change anything. It is written for people and for AI coding tools.
`AGENTS.md` has the general Expo rules. Where the two differ, this file is right for this project.

@AGENTS.md

## 1. What this is

Nexus AI is one app for chatting with different AI models (GPT, Claude, Gemini, Llama, Mistral) and with **our own model, Nexus**. It also has projects, a prompt library, agents, document chat, image generation, notes, a usage dashboard and subscription plans. It runs on Android, iOS and the web from the same code.

**Status (22 December 2026): the frontend is done, there is no backend.**

- No server, no database, no real login, no real AI and no payments.
- Replies, pictures and first-time data are samples. The app says so on screen ("Sample data", "Demo mode"). Keep these labels until the real thing is connected.
- What you change is saved on the device with AsyncStorage, under keys that start with `nexus-ai/`.
- The login accepts any email and password. A password is never saved, logged or sent. Keep it that way. The demo account on the login page is in `src/data/demoAccount.jsx`; remove it when there is a real login.

## 2. Start and check

```bash
npm install
npx expo start        # then press w for web, or scan the QR code with Expo Go
npm run lint          # must be clean
npx expo-doctor       # must pass every check
```

On Windows, if PowerShell blocks `npm` or `npx`, use `npm.cmd` and `npx.cmd`.

- Expo SDK 58, React Native 0.88, React 19, Expo Router.
- **Plain JavaScript in `.jsx` files, no TypeScript.** So there is no type check, and `npx tsc` from `AGENTS.md` does not apply.
- Add packages with `npx expo install <name>`, and only when really needed.
- There are no automated tests in the project yet.

## 3. Where things are

| Folder | What is in it |
|---|---|
| `app/` | Routes. Each file only shows one screen. (Not `src/app/`, as `AGENTS.md` says.) |
| `app/_layout.jsx` | Providers, icon font, and the list of all pages with their browser-tab titles |
| `src/screens/<area>/` | The pages |
| `src/components/<area>/` | Parts of pages. `common/` = buttons, fields, windows. `layout/` = sidebar, header, page frame |
| `src/services/nexusApi.jsx` | **The pretend backend. A real API goes here.** |
| `src/services/storage.jsx` | Saving on the device |
| `src/data/` | Models, plans, sample data, sample replies, menu links |
| `src/context/` | Theme, layout, conversations, toasts |
| `src/hooks/` | `useAppData`, `useResponsive`, `useCopy` and others |
| `src/styles/` | One `createStyles` per area. `ThemeColors.jsx` has every colour, `Layout.jsx` has sizes |
| `src/utils/` | Small helpers without any UI |

`App.jsx` and `index.js` in the main folder are leftovers. The app starts from `expo-router/entry`.

## 4. How data works

Pages never call storage or an API themselves. They ask for a collection:

```jsx
const { data: notes, setData: setNotes, isLoading } = useAppData('notes');
```

- `data` is `null` while loading. Show `<LoadingState />` until it is there.
- `setData` takes a new value or a function, updates every open page and saves the change.
- Collections: `models`, `conversations`, `projects`, `prompts`, `agents`, `notes`, `documents`, `images`, `account`, `preferences`, `sessions`. They are listed at the end of `src/data/sampleData.jsx`.
- Chat actions (send, stop, edit, regenerate, rename, delete) come from `useConversations()`.

Chat search is a window, not a page: `openSearch()` from `useLayout()` opens `SearchChatsModal`. The search icon in the sidebar uses it.

**Projects** group chats. Use `useProjects()` for the list and for adding, changing and deleting:

- A chat remembers its project by id, in `chat.project` (`null` = no project). In the sample data the id is the same as the first name.
- `startNewChat({ projectId })` starts a chat inside a project.
- Deleting a project keeps its chats. Archived chats are not counted in a project.
- In the sidebar, a click on "Projects" shows or hides the list (`SidebarProjects`). It starts hidden and the app remembers it. "All projects" under the list opens `/projects`.
- The page of one project is `/project?id=...`. Make the address with `projectRoute(id)`.
- "Instructions for the AI" are only saved. Send them with the chat when a real AI is connected.

**The + menu of the chat** is `ComposerMenu`, opened by `MessageInput`:

- Files, photos, camera (only on phones), files from the app (`LibraryModal`) and drawings (`SketchModal`) all become the same kind of attachment in `src/utils/files.jsx`. In the browser, files can also be dragged onto the chat page, pasted, or added with Ctrl + U. Nothing is uploaded.
- Create image, Web search, Deep research and Thinking are in `src/data/chatTools.jsx`. The chosen one is sent as `tool` with the message and saved in it. **All four give sample replies** (`toolReplies` in `sampleReplies.jsx`).

If you add a field to a list item, remember that people already have older items saved without it.

## 5. AI models and our own model

All models are in `createModels` in `src/data/sampleData.jsx`. A model that is added there shows up everywhere: the chat selector, Model Selection, Model Management and the dashboard.

**`nexus` is our own model.** The owner of Nexus AI develops it. Every user can choose it, next to GPT, Claude, Gemini, Llama and Mistral.

- **Users do not create or train models. There is no page for that, on purpose.** Do not add one unless the owner asks.
- Developing and training the model happens outside this app. The app only talks to the finished model, through the server.
- Its name, icon and texts are in `createModels`. "Nexus" is a working name.
- `status: 'In development'` shows a label on its card. Remove that line when the model is finished.
- For now it gives the same sample replies as the other models.
- The default model for new users is `modelId` in `createPreferences`. It is `gpt` now.
- The device only remembers which models are on or off. All other model data comes from the code, so everyone gets a new model right away.
- Use `findModel` and `findModelName` from `src/utils/models.jsx`. They also work when a saved choice points to a model that is gone.

## 6. Subscription plans

The page `/plans` shows Free, Pro, Max and High, with monthly and yearly prices and how much is used.

- `src/data/plans.jsx` has every price, limit and text. **They are examples.** The owner decides the real ones.
- `account.planId` and `account.billing` (`monthly` or `yearly`) hold the choice. Use `findPlan(planId)` to get a plan.
- Changing the plan only saves the choice on the device. **No payment is taken and no card is asked for.**
- The limits are shown, but nothing is blocked when they are reached.
- Later, the server must take the payment through a payment service, decide the plan and check the limits. Never trust the plan or the limits that the app sends, and never type or store card numbers in this app.

## 7. Connecting a real backend later

Change `src/services/nexusApi.jsx` and keep the function names. Then the pages can stay almost as they are.

| Function | Suggested request |
|---|---|
| `loadCollection` / `saveCollection` | `GET` / `PUT /api/<collection>` |
| `resetCollections` | Goes back to the sample data. Remove it, with its button in Settings, when real data arrives |
| `streamReply` | `POST /api/chat`, text arrives bit by bit through `onText`. Also send the chosen `modelId`: `streamReply` does not get it yet |
| `streamDocumentReply` | The same, with a document |
| `generateImages` | `POST /api/images` |

- `streamReply`, `streamDocumentReply` and `generateImages` return a function that stops the work. The Stop and Cancel buttons need it.
- `saveCollection` sends a whole collection each time. A real API will probably want one request per item.
- These functions have no error handling yet, because samples cannot fail. A real API needs error messages and a "try again" on the pages.
- Login, register, password, sessions and two-step sign-in are screens only and need real endpoints.
- **Never put an AI provider key in this app.** Anyone can read it from the app. Keys belong on the server.
- `.gitignore` already mentions a future FastAPI backend. That is an idea, nothing is built.

## 8. Code style

- Arrow functions, `export default` on the last line, 4 spaces, short comments in simple English.
- Styles: `const styles = useThemedStyles(createStyles)`. Never write a colour in a component, take it from `useTheme().colors`. Every colour needs a dark and a light version.
- Page frame: `<PageLayout title subtitle isSample actions>`.
- Messages: use `useToast()`. `Alert.alert` does nothing on the web.
- Icons: `<Icon name="..." />` with Lucide names.
- Every button without text needs a `label`. Use `role` and `aria-*`.
- Moving to another page: `openPage('/route')` from `useLayout()`, because it also closes the phone menu.

**To add a page:** make `src/screens/<area>/Name.jsx`, a small route file in `app/`, a line in `pages` in `app/_layout.jsx`, and a link in `src/data/navigationItems.jsx`.

## 9. The design

The owner wants it **professional and calm, not playful, and not a copy of ChatGPT**. Keep to this:

- One accent colour (dark green). Everything else is neutral. No bright colours on buttons, icons or backgrounds.
- The normal system font. Titles are semi-bold and not large. No decorative fonts.
- Small corners: use `radius` from `Layout.jsx` (6 to 12). No round "pill" buttons.
- The sidebar is dark in both themes. It gets its colours from `SidebarTheme`. Windows that open from the sidebar go inside `<AppTheme>`, so they look like the rest of the app.
- A chat is a **thread**: you and the reply on the left, joined by a thin line. No speech bubbles.
- A new chat is a small workspace: greeting, message box, starters, last chats and projects.
- The + menu follows a picture from the owner, also its coloured icons. Do not change its layout.
- The logo is `Logo.jsx`. The files in `assets/` are the same mark.

## 10. Things that already went wrong once

- **Do not use `flex: 0`.** On the web it squashes the block and things overlap.
- Animations: `useNativeDriver: Platform.OS !== 'web'`.
- Text inputs need `outlineStyle: 'solid'` and `outlineWidth: 0`, or the web draws a second box inside them.
- When you split text into words, keep `\p{M}` in the pattern. Without it Bengali and Hindi words break apart.
- Keyboard shortcuts must listen with `addEventListener('keydown', ..., true)`. A text box stops the key before a normal listener hears it.
- The app waits for the icon font in `_layout.jsx`. Without that, icons first show as empty squares.

## 11. Before you say it is done

1. Lint and `expo-doctor` pass.
2. Look at the page at about 375, 768 and 1280 px wide, in light and dark. The layout changes at 768 and 1100.
3. Click the buttons you touched, and check that the browser console is empty.
4. Try it on a real phone if you can. **So far only the web version was tested, also at phone width. The Android bundle builds, but nobody has run it on a device yet.**

## 12. Working together

- Ask the owner before you push, deploy, publish or upload a build.
- Keep passwords and keys out of git. `.env` files are ignored.
- This project stands alone. Do not copy code or data from other projects into it.
- When you change how something works, update this file in the same change.
