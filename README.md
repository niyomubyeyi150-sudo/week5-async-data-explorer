# Part 1: Anatomy of package.json

## 1. General Fields

- **name:** Identifies the project or package. In my project, the name is `data-explorer`.
- **version:** Specifies the current version of the project. Mine is `0.0.0`.
- **private:** Prevents accidental publishing of the project to npm. Mine is `true`.
- **type:** Specifies the module system. `module` allows me to use ES Modules with `import` and `export`.

## 2. Scripts

- **dev:** Runs `node init` and then starts the Vite development server.
- **build:** Runs `node init` and then creates an optimized production build using Vite.
- **preview:** Starts a local server to preview the production build.

## 3. devDependencies

- **vite (^8.3.4):** A frontend build tool that provides a development server and builds the application for production. It is a devDependency because it is needed during development and building.

## 4. dependencies

- **@tailwindcss/vite (^4.3.3):** A Vite plugin that integrates Tailwind CSS with Vite. It is listed as a dependency in my project because the application uses it in its Vite configuration.
- **tailwindcss (^4.3.3):** A CSS framework that provides utility classes for styling the application. It is listed as a dependency in my project.

## 5. Difference Between dependencies and devDependencies

- **dependencies:** Packages required by the application at runtime or included in its application setup.
- **devDependencies:** Packages mainly needed during development, testing, and building the application.