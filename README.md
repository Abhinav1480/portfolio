# Abhinav — Developer Portfolio

A React portfolio with a 3D globe and particle visuals, animated sections, project cards, experience, skills, and a contact form.

## Stack

React 19 and Vite provide the app shell. Three.js, React Three Fiber, and Drei support the 3D visuals; GSAP drives animations. The contact form uses the EmailJS browser SDK. Styling lives in component CSS files.

## Run locally

Use Node.js compatible with the pinned Vite version and npm.

```bash
npm ci
npm run dev
```

Open the local URL reported by Vite.

| Command | Purpose |
| --- | --- |
| `npm run lint` | ESLint checks |
| `npm run build` | Build static output in `dist/` |
| `npm run preview` | Preview the built site locally |

## Contact configuration

`src/components/Contact.jsx` passes placeholder service ID, template ID, and public key strings to `emailjs.sendForm`. The form cannot send mail until those values and a matching EmailJS template are configured. There is no server-side mail API and no environment-variable-based configuration in this component.

## Source map

- `src/App.jsx`: assembles the portfolio sections.
- `src/components/`: section components, globe, particles, cursor, and styles.
- `src/index.css`, `src/App.css`: shared styles.
- `vite.config.js`: build and deployment base configuration.
- `public/`: static assets.

## Deployment and checks

Publish the `dist/` directory with a static host and ensure the Vite base path matches the deployment URL. A `deploy` script using `gh-pages` is present; it publishes output remotely, so run it only when intending to publish.

Before deployment, replace personal content as needed, configure the contact form, and verify project links, animations, mobile layout, and form error/success states. There is no automated test script.
