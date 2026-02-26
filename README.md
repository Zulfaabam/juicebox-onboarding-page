# Juicebox Onboarding Page

Juicebox Onboarding Page built with visual excellence and smooth performance in mind, it leverages GSAP for advanced animations and Next.js for a robust architectural foundation.

## ✨ Features

- **Dynamic Onboarding Flow**: A multi-step journey including interactive slides and data collection.
- **GSAP Animations**: Fluid transitions, hexagon scaling, and custom hover effects (e.g., the title collapsing from "juicebox" to "jb").
- **Premium UI**: Modern aesthetics using custom typography (Agrandir, Sohne, Bagoss) and a dark, sleek theme.
- **Interactive Components**: Custom-built buttons, inputs, and progress indicators.
- **Success Screen**: Celebratory final screen with Lottie animations.

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [GSAP](https://greensock.com/gsap/) & [Lottie](https://lottiefiles.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Vercel](https://vercel.com/) (with Analytics)

## 🚀 Getting Started

To run this project locally, follow these steps:

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed. This project uses [pnpm](https://pnpm.io/) as the package manager.

### Installation

1.  **Clone the repository**:

    ```bash
    git clone https://github.com/Zulfaabam/juicebox-onboarding-page.git
    cd juicebox-onboarding-page
    ```

2.  **Install dependencies**:

    ```bash
    pnpm install
    ```

3.  **Run the development server**:
    ```bash
    pnpm dev
    ```

The application will be available at `http://localhost:3000`.

## 📁 Project Structure

- `/app`: Next.js App Router pages and global styles.
- `/components`: Reusable UI components (Buttons, Inputs, Hexagons).
- `/components/onboarding`: Specific steps of the onboarding journey.
- `/lib`: Utility functions, constants, and font configurations.
- `/types`: Shared TypeScript type definitions.
- `/public`: Static assets (SVG icons, Lottie files, etc.).

## 📝 Scripts

- `pnpm dev`: Starts the development server.
- `pnpm build`: Creates an optimized production build.
- `pnpm start`: Starts the production server.
- `pnpm lint`: Runs ESLint for code quality checks.
