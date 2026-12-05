// Tailwind goes through PostCSS, which both bundlers run (Turbopack for `next dev`, webpack for `next build`): the Turbopack-only loader
// of `@tailwindcss/turbopack` is not an option, because the build has to be webpack (see the README, "Deployment"). The seven CSS modules
// of the Arc UI components have no Tailwind rule in them and go through the plugin untouched.
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
