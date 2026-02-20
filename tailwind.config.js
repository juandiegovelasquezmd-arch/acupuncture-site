/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'dusty-rose': '#DCAE96',
                'gold': '#D4AF37',
                'off-white': '#F9F9F7',
                'charcoal': '#333333',
            },
            fontFamily: {
                serif: ['Playfair Display', 'serif'],
                sans: ['Lato', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
