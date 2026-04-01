export const docs: Record<string, string> = {
  "README.md": `# 👋 Welcome to the Scrooch Documentation!
👀 So you're here to make a cool Scratch Mod-

😃 And you've come to the right place!

😎 Let's start making something cool!

### 🤔 So which Scrooch Version do you wanna use? 
#### ⚖️ Let me compare them for you.

| Feature                       | Scrooch 2 | Scrooch 3  |
| ----------------------------- | :-------: | :-------:  |
| Latest                        | ❌        | ✅        |
| Customisable Default Project  | ✅        | ❌        |
| More Customisability          | ❌        | ✅        |
| User-Friendly Interface       | ✅        | ✅        |
| Easier to Publish             | ❌        | ✅        |
| Active Development            | ❌        | ✅        |
| Supports Flash                | ✅        | ❌        |
| Supports HTML                 | ❌        | ✅        |

### 🤔 Still unsure?
I recommend Scrooch 3, but you can choose Scrooch 2 if you'd like.

Click the version you chose in the sidebar to get started!`,

  "setup/v2.md": `# 📦 How to setup Scrooch 2
---
> ⚠️ **Warning:** This version will no longer recieve updates. Please use Scrooch 3 for the best experience!
---
### 📁 How to make a Scrooch 2 Project:
1. Click on [**This Link**](https://sites.google.com/view/scrooch-2/create/scratch-2/code) to create a Scrooch 2 Project.
2. Next, **Code** the default project for your new Scrooch 2 Project **(Make sure to save it when you're done!)**
3. **Convert your SB2 to SWF** on the next page. Make sure to select **"[] Show as Editor"** and set the **Width** to **[1480]** and **Height [980]**.
4. **Play** your Scrooch project in the next Play page.
5. **If you wanna distribute your mod,** you can use extras -> SWF to EXE and visit that link.
    (**Make sure** to add the credits noted on the Convert page if you do this.)`,

  "setup/v3.md": `# 🧰 Getting Started with Scrooch 3

Welcome to the **Scrooch 3 Modding Framework**! This guide will help you set up and customise your Scratch mod powered by Scrooch.

---

## 🧪 1. Clone the Template

To get started, click this link:

👉 [**Clone Scrooch3**](https://github.com/new?template_name=Scrooch3&template_owner=scrooch-project&use_v2_form=false)

---

## 🌍 2. Enable GitHub Pages

After duplicating your repository:

1. Go to **Settings > Pages**
2. Under **Source**, select:

   * Branch: \`editor\`
   * Folder: \`/ (root)\`
3. GitHub will give you a public link like:

   \`\`\`
   https://your-username.github.io/your-mod-name
   \`\`\`

Please wait a minute and then go to it. Every time you load your mod's site after making an update, press **CTRL+SHIFT+R** to ensure it loads the latest version.

---

## 🖼️ 3. Replace Icons & Assets

You can change the look of your editor by replacing SVGs. For example:

| File Path                                            | Description                       |
| ---------------------------------------------------- | --------------------------------- |
| \`static/assets/10db5ce4c37ebd51abc46eb6840d4cfa.svg\` | Stop button icon                  |
| \`static/assets/9525874be2b1d66bd448bf53400011a9.svg\` | Green Flag icon (editor UI)       |
| \`static/blocks-media/green-flag.svg\`                 | "When Flag Clicked" block icon    |
| \`static/blocks-media/blue-flag.svg\`                  | Keep the same as "green-flag.svg" |

---

## 📝 4. Change the Page Titles

In **both** \`js/editor.js\` and \`js/player.js\`, press **Ctrl+F** and search for:

\`\`\`
PenguinMod -
\`\`\`

Then:

* Replace \`"PenguinMod"\` with the name you want in the browser title.
* Look 2 lines below and change \`"PenguinMod"\` again to your mod's name.

---

## ⭐ 5. Customise the Featured Projects

You can replace the default featured projects section with your own Scratch studio.

### ✅ Steps:

1. Create a studio on your Scratch account and add the projects you want to feature.
2. Get your studio ID from the URL
   *(example: \`https://scratch.mit.edu/studios/51500179\` → ID is \`51500179\`)*
3. Open both:

   * \`js/editor.js\`
   * \`js/player.js\`
4. Press **Ctrl+F** and search for:

\`\`\`
27205657
\`\`\`

5. Replace it with your own studio ID.
6. Click **Replace All**

🎉 Now your custom featured projects will appear at the bottom of your mod!

---

## 🔗 6. Edit Footer Links

You can replace the default footer links (like "TurboWarp Packager", "Embedding", "Source Code") with your own.

### ✅ To do this:

1. Open **\`editor.js\`** and **\`js/player.js\`**
2. Press **Ctrl+F** and search for:

\`\`\`
TurboWarp Packager
\`\`\`

3. You'll find link blocks like this:

\`\`\`js
}, 'TurboWarp Packager'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("a", {
  href: "https://docs.turbowarp.org/embedding"
}, 'Embedding'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("a", {
  href: "https://docs.turbowarp.org/url-parameters"
}, 'URL Parameters'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("a", {
  href: "https://github.com/TurboWarp/scratch-gui"
}, 'Source Code'),
\`\`\`

4. **Important:** The text that appears for each link (what users actually see) is **below the \`href\`** — the \`'TurboWarp Packager'\`, \`'Embedding'\`, \`'URL Parameters'\`, and \`'Source Code'\` strings. Edit these to change the displayed names.
5. Update the \`"href"\` to point to your own docs pages or sites.

❗️ Do **not** delete entire JSX blocks — just update the content and URLs.

---

Scrooch 3 is based on [PenguinMod's \`gh-pages\` branch](https://github.com/PenguinMod/penguinmod.github.io/tree/gh-pages/)`,

  "demos.md": `# 🎮 Live Demo

Here you can try out some example Scratch mods made with **Scrooch 3**.

---

## 🐱 CattyMod
A fun mod based on Scratch that has weird tools like- A Linux Distro?!

🔗 **Live Site:** [cattymod.app/editor](https://cattymod.github.io/editor/)

---

## 🥚 EggMod
The "eggiest" scratch mod!

🔗 **Live Site:** [ezzyplanet493.github.io/eggmod](https://ezzyplanet493.github.io/eggmod/)

---

## 🧪 More demos coming soon...
We'll add more Scrooch-powered mods here in the future, so stay tuned!`,

  "about.md": `## 🧾 About Scrooch

### 🔧 What is Scrooch?

**Scrooch** is a free web tool that lets you create a **Scratch 2.0/3.0 mod** with ease.
With Scrooch 2, you can:

- Edit Scratch 2 projects in an embedded legacy editor
- Convert \`.sb2\` files to \`.swf\` format
- Instantly test mods using **Ruffle** — no Flash plugin needed

But, With **Scrooch 3** you can easily easily make a cool Scratch Mod!
---

### 🎯 Why I Made It

Scrooch was made as a fun, powerful alternative to my earlier tool, **EditableScratch**, which just rebranded the Scratch site.
Scrooch offers:

- Mostly No use of official Scratch branding
- A custom default project ready to mod
- A focus on creativity, editing, and conversion

### 👤 Credits & Licensing

#### 🐱 Catty Usage

*Catty* is my original character, created by recoloring and customizing Griffpatch's Scratch Cat platformer costume to give Scrooch its own unique mascot.

> **ScratchCat** is a trademark of the Scratch Team.
> Scratch is a project of the **Lifelong Kindergarten Group at the MIT Media Lab**.
> Scrooch is **not affiliated with or endorsed by** the Scratch Team or MIT.

> *Special thanks to Griffpatch for the original Scratch Cat platformer costume that inspired Catty.*


---


#### 🧠 Scratch 2 Editor

The embedded editor was made by me — it's my own custom-built version called **Scratch 2 Legacy**:
👉 [https://github.com/noahscratch493/Scratch-2-Legacy](https://github.com/noahscratch493/Scratch-2-Legacy)

#### 🔁 SB2 to SWF Converter

The \`.sb2\` to \`.swf\` conversion tool is based on the open-source converter by **AsentientBot**:
👉 [https://asentientbot.github.io/scratch/](https://asentientbot.github.io/scratch/)
All credit goes to AsentientBot for the original implementation.

#### 🧩 Flash Emulation

Scrooch uses **Ruffle**, an open-source Flash Player emulator:
👉 [https://ruffle.rs](https://ruffle.rs)

#### 💾 SWF to EXE Converter

The optional SWF-to-EXE tool linked on this site is hosted at:
👉 [https://pdfrecover.herokuapp.com/swftoexe/](https://pdfrecover.herokuapp.com/swftoexe/)
⚠️ **I did not make this tool.** It is provided by a third party, and some ads on the page may be unsafe — **please don't click any ads**.

---

### 🙌 Special Thanks

- **AsentientBot**, for the awesome converter
- The **Scratch Team**, for making Scratch possible
- The **Ruffle team**, for keeping old Flash content alive
- The Scratch modding community — you're all legends 🧡`,
};
