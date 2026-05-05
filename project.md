# Akshar Tech - Agency Portfolio Website

## Overview
Akshar Tech is a modern, high-end digital agency portfolio website. The project focuses on delivering a premium user experience through advanced CSS aesthetics, smooth animations, and a cohesive, minimalist design system.

## Tech Stack
*   **Structure**: HTML5
*   **Styling**: Vanilla CSS3 (Custom Variables, CSS Grid/Flexbox, Glassmorphism)
*   **Interactivity**: Vanilla JavaScript (ES6+)

## Key Features & Implementations

### 1. The "Wall" Parallax Experience
*   Implemented a global, fixed background "wall" featuring a subtle geometric grid.
*   All page content and sections have been made transparent or semi-transparent (glassy), allowing the content to seamlessly scroll *over* the stationary background, creating a deep parallax effect without heavy JavaScript.

### 2. Premium Modern Forms
*   **Floating Labels**: Forms utilize a modern floating-label architecture where labels sit inside the input and elegantly shrink/float to the top when focused.
*   **Aesthetic Inputs**: Inputs feature a "filled" style with soft backgrounds (`var(--bg-alt)`), rounded corners (`var(--radius-lg)`), and subtle inner shadows to provide a tactile, expensive feel (similar to Stripe/Apple UI).
*   **Dynamic Focus States**: Fields glow with the brand's primary purple color and cast soft shadows upon interaction.
*   Applied to both the **Contact Page Form** and the **Careers Page Application Modal**.

### 3. Interactive Components
*   **CurvedLoop Marquee**: Integrated a custom, high-performance vanilla JS port of a React-based curved marquee component, adding dynamic movement to the homepage.
*   **Contact Map Integration**: Added a floating, styled "Get Directions" action button directly into the Contact page map UI.
*   **Custom Scrollbars**: Implemented branded, custom webkit scrollbars for modal windows to maintain aesthetic consistency.

### 4. Minimalist Data Display
*   Refined the Contact Page information cards by removing heavy borders and solid backgrounds, allowing text and primary-colored icons to sit cleanly against the global wall background.

## Future Development Notes
*   **Backend Integration**: The `applicationForm` (Careers) and `contactForm` (Contact) are currently front-end only and need to be wired to a backend service (e.g., Formspree, Node.js server, or serverless functions) to process submissions.
