# Week 6 · Day 5 — npm Packages and Semantic Versioning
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

## Part 2: Semver Drills

### 1. What is Semantic Versioning?

Semantic Versioning (Semver) is a system used to identify package versions. A version normally has three numbers:

**MAJOR.MINOR.PATCH**

Example: `1.2.3`

- **MAJOR (1):** Changes that are not backward-compatible and may break existing code.
- **MINOR (2):** Adds new features while maintaining backward compatibility.
- **PATCH (3):** Fixes bugs without adding breaking changes.

### 2. Version Range Comparison

The exercise provides four version ranges and five package versions to check.

| Version Range | 1.2.3 | 1.2.9 | 1.3.0 | 1.9.9 | 2.0.0 |
|---|---|---|---|---|---|
| `^1.2.3` | Yes | Yes | Yes | Yes | No |
| `~1.2.3` | Yes | Yes | No | No | No |
| `1.2.3` | Yes | No | No | No | No |
| `>=1.3.0` | No | No | Yes | Yes | Yes |

### 3. Explanation of Each Version Range

**A. ^1.2.3 (Caret)**

Allows compatible updates starting from version 1.2.3, but does not allow version 2.0.0 or higher.

Allowed:
- 1.2.3
- 1.2.9
- 1.3.0
- 1.9.9

Not allowed:
- 2.0.0

**B. ~1.2.3 (Tilde)**

Allows patch updates starting from 1.2.3 but does not allow a new minor version.

Allowed:
- 1.2.3
- 1.2.9

Not allowed:
- 1.3.0
- 1.9.9
- 2.0.0

**C. 1.2.3 (Exact Version)**

Allows only the exact specified version.

Allowed:
- 1.2.3

Not allowed:
- 1.2.9
- 1.3.0
- 1.9.9
- 2.0.0

**D. >=1.3.0 (Greater Than or Equal To)**

Allows version 1.3.0 and all newer versions.

Allowed:
- 1.3.0
- 1.9.9
- 2.0.0

Not allowed:
- 1.2.3
- 1.2.9

### 4. Conclusion

Semantic Versioning helps developers control package updates and avoid unexpected breaking changes.

- `^` allows compatible updates.
- `~` allows patch updates.
- An exact version allows only one specific version.
- `>=` allows the specified version and newer versions.

---

## Part 3: Package Evaluation

### 1. Comparing Moment.js, Day.js and date-fns

**A. Moment.js**

- A JavaScript library used to parse, validate, manipulate and format dates.
- Provides many date and time features.
- Has a relatively large bundle size.
- It is considered a legacy project and is not recommended for new projects.

**B. Day.js**

- A lightweight JavaScript date library.
- Has an API similar to Moment.js.
- Supports date formatting and manipulation.
- Uses plugins for additional functionality.
- Uses immutable date operations.

**C. date-fns**

- A JavaScript library that provides individual date functions.
- Supports date formatting, calculations and manipulation.
- Supports tree-shaking, allowing developers to include only the functions they need.
- Works with native JavaScript Date objects.

### 2. Bundle Size Comparison

The following are approximate minified and gzipped package sizes from the comparison:

| Package | Bundle Size |
|---|---:|
| Moment.js | 19.8 KB |
| Day.js | 3 KB |
| date-fns | 17.1 KB |

Day.js has the smallest reported bundle size in this comparison.

Note: Actual application bundle size depends on the functions, plugins and build configuration used.

### 3. Which Package Would I Choose for a Small Application?

I would choose **Day.js** because:

- It has a small bundle size.
- It is easy to learn and use.
- Its API is similar to Moment.js.
- It supports date formatting and manipulation.
- It provides additional features through plugins.

It is a good choice for a small application that needs more than basic date formatting.

### 4. Could Intl.DateTimeFormat Replace These Libraries?

Yes, but only for certain tasks.

`Intl.DateTimeFormat` is a built-in JavaScript feature that formats dates and times without installing an external package.

It can:
- Format dates and times.
- Support different languages and locales.
- Display dates in different time zones.
- Customize date formats.

Example:

```javascript
const today = new Date();

const formatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

console.log(formatter.format(today));
```

Possible output:

```text
2 December 2026
```

However, Intl.DateTimeFormat does not provide a complete set of date manipulation, parsing and calculation functions.

### 5. Conclusion

For a small application:

- I would use `Intl.DateTimeFormat` if I only need basic date and time formatting.
- I would choose Day.js if I need date formatting and manipulation.
- I would consider date-fns if I need individual date utility functions.
- I would avoid choosing Moment.js for a new project because it is a legacy library.

**My final choice: Day.js**, because it is lightweight, easy to use and provides useful date manipulation features.