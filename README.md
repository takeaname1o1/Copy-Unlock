# 🔓 Copy Unlock

**Copy Unlock** is a powerful browser extension built with [WXT](https://wxt.dev/) that reinstates your digital freedom by bypassing restrictive website behaviors. It enables text selection, copying, pasting, and the right-click context menu on sites that try to block them.

![Copy Unlock Banner](public/icon/unlock.svg)

## ✨ Features

- **Nuclear Unlock**: Bypasses restrictions at the root by capturing and stopping event listeners (`copy`, `contextmenu`, `selectstart`, etc.) before they reach the website's scripts.
- **CSS Override**: Forces `user-select: text` and `pointer-events: auto` across all elements to ensure content is always interactable.
- **Dynamic Cleanup**: Automatically removes inline event handlers (like `oncopy` or `oncontextmenu`) from dynamically loaded elements using a MutationObserver.
- **Per-Domain Toggle**: Enable or disable the extension for specific websites. Your preferences are saved automatically.
- **Zero Configuration**: Works out of the box with a "Nuclear" approach that handles even the most stubborn restrictions.
- **Visual Status**: The extension icon changes color (Green/Orange) to reflect the current unlock status of the active tab.

## 🛠️ Tech Stack

- **Framework**: [WXT](https://wxt.dev/) (Web Extension Toolbox)
- **Bundler**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Package Manager**: [pnpm](https://pnpm.io/)

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (Latest LTS recommended)
- [pnpm](https://pnpm.io/)

### Development

1.  **Install dependencies**:
    ```bash
    pnpm install
    ```
2.  **Run in development mode**:
    ```bash
    pnpm dev
    ```
    This will start the WXT development server and automatically load the extension into a clean browser instance.

3.  **Build for production**:
    ```bash
    pnpm build
    ```
    The output will be in the `.output` directory.

## 📂 Project Structure

- `entrypoints/content.ts`: The "Nuclear" unlock logic that runs on every page.
- `entrypoints/background.ts`: Handles the extension toggle logic and icon updates.
- `public/icon/`: Icons and static assets.
- `wxt.config.ts`: Main configuration for the extension and manifest.

## 📜 License

This project is licensed under the MIT License.
