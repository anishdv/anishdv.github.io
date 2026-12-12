# Anish Devnani — Portfolio

Brick-and-cream editorial portfolio for Anish Devnani, a software engineer at Cisco. The site is a static React app served by an unprivileged Nginx container.

## Local development

Requires Node.js 20+.

```bash
npm ci
npm run dev
```

Quality checks:

```bash
npm run lint
npm run build
```

The production files land in `dist/`. Preview them with `npm run preview`.

## Run with Podman

Build and run the production image:

```bash
podman build --format docker -t anish-portfolio -f Containerfile .
podman run --rm \
  --name anish-portfolio \
  -p 8080:8080 \
  --read-only \
  --tmpfs /tmp \
  --tmpfs /var/cache/nginx \
  --tmpfs /var/run \
  --security-opt no-new-privileges \
  --cap-drop ALL \
  anish-portfolio
```

Or:

```bash
BUILDAH_FORMAT=docker podman compose up --build
```

Open [http://localhost:8080](http://localhost:8080). Resume download lives at `/Anish_Devnani_Resume.pdf`.

The image runs as a non-root Nginx user on port 8080, with a read-only root filesystem, dropped capabilities, and security headers including CSP and clickjacking protections.

## Content

Portfolio copy lives in `src/data/content.ts`. Replace `public/Anish_Devnani_Resume.pdf` when the resume changes.
