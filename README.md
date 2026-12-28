# ₹2 Smile Machine

![Printed station ticket in the mobile fallback view](preview.webp)

## Keep or share the print

After printing, choose Download Smile to save a PNG. On compatible HTTPS browsers, Share Ticket opens the operating system share sheet for the generated image. The share control appears only after the browser accepts the file type. Canceling returns you to the ticket.

The share function prepares the file locally. Check the contents before choosing a recipient. Print twice and confirm the second share uses the latest ticket. Desktop browsers without file sharing retain download.

A 3D interactive nostalgia experience inspired by the old coin-operated machines found around Indian railway stations.

## Experience

- Three.js procedural machine
- GSAP-driven interactions
- Canvas-generated keepsake ticket
- Procedural audio
- Mobile performance safeguards
- Reduced-motion support
- No login or analytics requirement

## The virtual coin

Pick Station platform, Monsoon afternoon or Last school bell. Inserting the virtual ₹2 starts the 3D print sequence. There is no payment step. Each route offers three original memories. Print Another draws a different prompt locally. Choose Home to change destination. The fallback printer uses the station deck when WebGL is unavailable.

The printer uses an 800 × 1100 canvas. Check the downloaded PNG, use the keyboard to change routes, and confirm that the ticket remains readable on a narrow screen. The browser loads Three.js and GSAP from a CDN.

## Stack

HTML5 · CSS3 · JavaScript · Three.js · GSAP · Canvas API

## Run locally

```bash
git clone https://github.com/suryaprabhaz/nostalgia-machine.git
cd nostalgia-machine
```

Open `index.html` through a static server for the best browser-module behavior.

## Performance and accessibility

The experience accounts for mobile devices and `prefers-reduced-motion`. Future production iterations should continue to measure frame rate, memory usage and asset-loading cost.

## License

Experimental digital art — built for learning and demonstration.
