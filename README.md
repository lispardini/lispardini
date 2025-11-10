# Lis Pardini Portfolio Component

This repository contains a reusable React component that renders a complete portfolio profile for Lis Pardini, an immigration business plan specialist. The component is written in TypeScript (`.tsx`) and uses [Tailwind CSS](https://tailwindcss.com/) utility classes along with [lucide-react](https://www.npmjs.com/package/lucide-react) icons.

## Getting Started

1. Install the icon dependency:
   ```bash
   npm install lucide-react
   ```
2. Ensure Tailwind CSS (or another utility-first CSS framework providing the same class names) is configured in your project.
3. Copy `src/Portfolio.tsx` into your React application and import it wherever you want to display the portfolio page:
   ```tsx
   import Portfolio from './Portfolio';

   export default function App() {
     return <Portfolio />;
   }
   ```

## Customization

- Replace contact details, service listings, or sample work content by editing the structured data at the top of `Portfolio.tsx`.
- If you are not using Tailwind CSS, swap the class names for ones that match your styling solution.

## License

This project is provided without a specific license. Feel free to adapt the component for personal or professional use.
