# PrettyBykikky

PrettyBykikky is a beauty studio website for showcasing hair and nail services, sharing
style inspiration, and helping clients request appointments through WhatsApp.

## Features

- Responsive homepage with service highlights and AOS entrance animations.
- Service catalog for nail and hair appointments, including descriptions, prices, and
  estimated durations.
- Horizontal, scrollable gallery of hair and nail styles.
- Booking form that lets clients select a service and opens WhatsApp with their booking
  details ready to send.
- Contact page with phone, email, and studio address.
- Light and dark themes.

## Pages

| Route | Description |
| --- | --- |
| `/` | Homepage and featured services |
| `/services` | Service catalog, starting with Nails |
| `/services/nails` | Nail services |
| `/services/hair` | Hair services |
| `/gallery` | Hair and nail inspiration |
| `/booking` | Appointment request form |
| `/contact` | Studio contact information |

## Tech stack

- [Next.js](https://nextjs.org/) App Router
- React
- Tailwind CSS
- [AOS](https://michalsnik.github.io/aos/) scroll animations
- `next-themes` for light and dark mode

## Getting started

### Requirements

- Node.js and npm

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site. The development
server refreshes the page as you edit files.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |

To run the production version locally:

```bash
npm run build
npm start
```

## Project structure

```text
app/
  booking/       Appointment request page
  contact/       Contact page
  gallery/       Scrollable image gallery
  services/      Hair and nail service catalog
  component/     Shared header, footer, booking form, and UI components
  page.js        Homepage
  layout.js      Shared layout, fonts, theme, and metadata
  globals.css    Global styles and theme colors
public/
  Images/        Brand and site imagery
```

## Updating site information

- **Services, prices, and durations:** edit the `services` data in
  `app/services/ServicesCatalog.js`.
- **WhatsApp booking number:** edit `businessWhatsAppNumber` in
  `app/contactInfo.js`. Use the international format without a leading `+`.
- **Contact details:** update the phone, email, and address in `app/contact/page.js`.
- **Gallery images and captions:** edit `galleryItems` in `app/gallery/page.js`.
- **Social profile URLs:** update `socialLinks` in `app/component/Footer.js`.

## Deployment

Build the project with `npm run build`, then deploy it to a platform that supports
Next.js, such as [Vercel](https://vercel.com/). Refer to the
[Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying)
for other hosting options.
