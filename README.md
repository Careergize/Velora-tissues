# Velora Tissues

React + Vite, Tailwind CSS, Lucide icons, Framer Motion and React Router.

## Development

npm install
npm run dev
npm run build

## Configuration

Update `src/data/products.js` with confirmed company details, product specifications, statistics and an enquiry API endpoint. The API receives a JSON POST and must return a successful HTTP status only when the enquiry is accepted. Without an endpoint, the form downloads an enquiry and clearly states that it has not been sent.

Product compositions are original AI-generated concepts, not photographs of actual Velora products. Manufacturing and forest photographs are illustrative remote Unsplash assets. Replace with licensed company photography before a commercial launch. Contact details, social links, map, unverified figures and certifications have deliberately not been invented. Mission and vision text are proposed editable brand copy.

Static hosting should route unknown URLs to index.html for React Router.

## Editorial product slider

The homepage uses an original transparent product sheet with four tissue concepts. The slider uses a 970 ms measured panel wipe, independently layered parallax, floating details, arrow and tab navigation, horizontal swipe and keyboard support. Autoplay pauses for six seconds after interaction and while offscreen. A visible pause control is available. Reduced motion swaps slides instantly and disables autoplay and decorative movement. All product and company pages remain available. No WebGL dependency or scroll pinning is used.

