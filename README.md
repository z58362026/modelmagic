# Vite Vue 3 TypeScript Project

This project is a modular application built using Vite, Vue 3, and TypeScript. It consists of several sub-applications, each serving a specific purpose, and utilizes ESLint for code management.

## Project Structure

```
vite-vue3-ts-project
├── apps
│   ├── main-app              # Main application
│   ├── data-management       # Data management platform
│   ├── model-training        # Model training platform
│   ├── system-management      # System management platform
│   ├── model-management       # Model management platform
│   └── model-service         # Model service platform
├── shared                    # Shared components and utilities
│   ├── components            # Shared components
│   ├── utils                 # Shared utility functions
│   └── styles                # Shared styles
├── .eslintrc.js             # ESLint configuration
├── package.json              # Project dependencies and scripts
├── tsconfig.json             # TypeScript configuration
└── README.md                 # Project documentation
```

## Getting Started

To get started with the project, follow these steps:

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd vite-vue3-ts-project
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the main application:**
   ```
   cd apps/main-app
   npm run dev
   ```

4. **Access other applications:**
   Each sub-application can be run similarly by navigating to its respective directory and executing `npm run dev`.

## Features

- **Modular Architecture:** Each application is self-contained, making it easy to manage and develop independently.
- **TypeScript Support:** Strong typing helps catch errors during development.
- **ESLint Integration:** Ensures code quality and consistency across the project.
- **Wujie Management Interface:** Provides a seamless management interface for the applications.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.