## Mini Seller Console - How to test locally

1. Copy the repository using the `git clone` method
2. `bun install` to install the dependencies
3. `bun dev` to run the server, which will open this URL: `http://localhost:5173` (Vite's default port).
3. Test:

* Search by name/company.
* Filter by status.
* Sort by score (toggle).
* Clicking on a row opens the slide-over.
* Edit email (test validation) and save.
* Clicking *Convert Lead* creates an opportunity.
* Reload the page: filters persist.

Is possible to see a demo version through [https://corp-coverpin.vercel.app/](https://corp-coverpin.vercel.app/) without install dependencies and without clone the repository in your machine.

---

## Why use Bun instead of NPM?

* **Speed**: Bun is extremely fast at installing packages and running scripts, much faster than NPM or Yarn. * All-in-one: Includes a package manager, bundler, and runtime, reducing the need for multiple tools.
* **Scripting Performance:** Scripts written in Node.js/JavaScript run faster thanks to Bun's optimized JavaScript engine.
* **Simplicity:** Minimal configuration, fewer duplicate lock files (such as `package-lock.json` or `yarn.lock`).
* **ESM Compatibility:** Native and modern support for ES modules, without the need for additional flags.
* **Built-in TypeScript:** Native TypeScript support without the need for additional configuration.

## Next Steps (Evolution Options)

* Implement optimistic updates with rollback on simulated error.
* Add bulk actions (e.g., bulk status changes).
* Add simple authentication (Firebase Auth).
* Implement small metrics (conversion rate) and CSV export.

## Technologies used
- React/Vite
- Typescript
- ESLint
- Tailwind
- Javascript
