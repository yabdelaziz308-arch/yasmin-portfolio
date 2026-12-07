// Lets TypeScript accept plain CSS imports such as `import "./globals.css"`.
// Newer TypeScript versions check side-effect imports, and Next.js only
// declares CSS modules (*.module.css), not global stylesheets.
declare module "*.css";
