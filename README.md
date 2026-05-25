# 💬 WA Archive Chat Viewer & Analytics

A sleek, premium, and **100% client-side** WhatsApp chat backup explorer. This tool parses your exported `.zip` archives or raw `.txt` logs directly inside your browser memory — meaning your private messages, photos, and voice notes never touch an external server.

## 🌐 Live Demo

👉 [Open the Viewer](https://nyctophile07.github.io/WpChatViewer-G/)

---

# ✨ Features

### 📱 WhatsApp UI Mirror
High-fidelity replication of the WhatsApp interface, complete with:
- Light/Dark mode
- Custom wallpaper backdrop
- Native chat bubble styling

### 👤 Identify "Me"
Instantly align any selected participant's messages to the right side (like your own outgoing messages) while everyone else remains on the left.

### 📊 Deep Analytics Dashboard
Real-time insights including:
- Message distribution stats
- Active hour heatmaps
- Most used emojis
- Word frequency analysis

### 🖼️ Local Media Gallery
Browse all extracted media attachments including:
- Images
- Videos
- Documents
- Audio files

All rendered in a native-style lightbox gallery.

### 🎙️ Vocal Speech Synthesizer
Integrated Web Audio API support for:
- Voice note playback
- Audio tracking
- In-browser speech demos

### 📱 Responsive Layout
Optimized for:
- Mobile devices
- Tablets
- Desktop browsers

---

# 🚀 How to Use

## Step 1 — Export Your WhatsApp Chat

You can export any individual or group chat directly from the official WhatsApp app.

---

## 📱 On iPhone (iOS)

1. Open the target WhatsApp chat
2. Tap the contact/group name at the top
3. Scroll down and tap **Export Chat**
4. Choose:
   - **Attach Media** *(recommended)*
   - **Without Media**
5. Save the generated `.zip` file

---

## 🤖 On Android

1. Open the target WhatsApp chat
2. Tap the **Three Dots (⋮)** menu
3. Select:

```text
More → Export Chat
```

4. Choose:
   - **Include Media**
   - **Without Media**
5. Save the generated `.zip` file

---

## Step 2 — Upload & Explore

1. Visit the hosted website:

👉 https://nyctophile07.github.io/WpChatViewer-G/

2. Drag & drop your exported:
   - `.zip` archive
   - or `.txt` chat log

3. Select yourself using the **Identify "Me"** dropdown

4. Explore:
   - 💬 Chat Viewer
   - 📊 Analytics Dashboard
   - 🖼️ Media Gallery

---

# 🔒 Privacy & Security

Your data never leaves your device.

## ✅ Zero Server Uploads
All processing happens locally inside your browser memory.

## ✅ No Tracking
No:
- analytics scripts
- telemetry
- cloud uploads
- remote APIs

## ✅ Ephemeral Memory
Refreshing or closing the tab permanently deletes all loaded data instantly.

---

# 🛠️ Local Development

## Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
cd YOUR_REPOSITORY
```

## Install Dependencies

```bash
npm install
```

## Start Development Server

```bash
npm run dev
```

## Build for Production

```bash
npm run build
```

---

# 🧰 Tech Stack

- React
- Vite
- Web Audio API
- JSZip
- Local Browser Storage APIs

---

# ❤️ Built For Privacy

Designed with a strong focus on:
- Privacy
- Transparency
- Local-first processing
- Zero cloud dependency

---

# 📄 License

This project is open-source and available under the MIT License.
