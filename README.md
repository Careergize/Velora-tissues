# Velora Tissues

React + Vite, Tailwind CSS, Lucide icons, Framer Motion and React Router.

## Development

npm install
npm run dev
npm run build

## Configuration

Update `src/data/products.js` with confirmed company details, product specifications and statistics. Product enquiries and the contact form use WhatsApp at +91 8640990099. The form validates the entered details and opens a prefilled WhatsApp message. Customers review the message and press Send in WhatsApp; opening the link alone does not send it.

Product compositions are original AI-generated concepts, not photographs of actual Velora products. Manufacturing photos in public/images/manufacturing are real company photos supplied by the owner and are used on the production-unit page and homepage. Contact details, social links, map, unverified figures and certifications have deliberately not been invented. Mission and vision text are proposed editable brand copy.

Static hosting should route unknown URLs to index.html for React Router.

## Editorial product slider

The homepage uses an original transparent product sheet with four tissue concepts. The slider uses a 970 ms measured panel wipe, independently layered parallax, floating details, arrow and tab navigation, horizontal swipe and keyboard support. Autoplay pauses for six seconds after interaction and while offscreen. A visible pause control is available. Reduced motion swaps slides instantly and disables autoplay and decorative movement. All product and company pages remain available. No WebGL dependency or scroll pinning is used.


## Product catalogue
The confirmed range is tissue napkins, toilet rolls, wet wipes, facial tissues and M fold tissues. Napkin dimensions are 22 × 20, 27 × 30, 27 × 27, 18 × 20, 30 × 30 and 33 × 33 cm. The catalogue includes search, category filters, sorting, product details and napkin size selection carried into enquiries. All product visuals carry the supplied Velora logo. Wet wipe and M fold product images are AI-generated illustrative concepts, not final packaging photographs.
