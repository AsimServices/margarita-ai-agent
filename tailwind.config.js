/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx}',
        './src/components/**/*.{js,ts,jsx,tsx}',
        './src/app/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        container: {
            center: true,
            padding: "2rem",
            screens: {
                "2xl": "1400px",
            },
        },
        extend: {
            colors: {
                petrol: {
                    50: '#e6f7f8',
                    100: '#cceef1',
                    200: '#99dde3',
                    300: '#66ccd5',
                    400: '#33bbc7',
                    500: '#1DE9B6',
                    600: '#006D77',
                    700: '#005258',
                    800: '#00383c',
                    900: '#001c1e',
                },
                navy: {
                    DEFAULT: '#083D77',
                    50: '#e6edf5',
                    100: '#ccdaeb',
                    200: '#99b5d7',
                    300: '#6690c3',
                    400: '#336baf',
                    500: '#083D77',
                    600: '#06315f',
                    700: '#052547',
                    800: '#03182f',
                    900: '#020c18',
                },
                coral: {
                    50: '#fef6f4',
                    100: '#fdeee9',
                    200: '#FFDDD2',
                    300: '#fbc7b8',
                    400: '#f8b19e',
                    500: '#E29578',
                    600: '#b5775f',
                    700: '#885947',
                    800: '#5b3c30',
                    900: '#2d1e18',
                },
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: {
                    DEFAULT: "#006D77",
                    foreground: "#ffffff",
                },
                secondary: {
                    DEFAULT: "#E29578",
                    foreground: "#ffffff",
                },
                destructive: {
                    DEFAULT: "#EF4444",
                    foreground: "#ffffff",
                },
                muted: {
                    DEFAULT: "#F1F5F9",
                    foreground: "#64748b",
                },
                accent: {
                    DEFAULT: "#1DE9B6",
                    foreground: "#0F172A",
                },
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
            },
            spacing: {
                '18': '4.5rem',
                '88': '22rem',
                '128': '32rem',
            },
            maxWidth: {
                '8xl': '88rem',
                '9xl': '96rem',
            },
            borderRadius: {
                lg: "0.75rem",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            boxShadow: {
                'petrol': '0 4px 20px -5px rgba(0, 109, 119, 0.3)',
                'petrol-lg': '0 10px 30px -10px rgba(0, 109, 119, 0.4)',
                'coral': '0 4px 20px -5px rgba(226, 149, 120, 0.3)',
                'glow': '0 0 20px rgba(29, 233, 182, 0.3)',
            },
            keyframes: {
                "fade-in": {
                    '0%': { opacity: 0 },
                    '100%': { opacity: 1 },
                },
                "slide-in-left": {
                    '0%': { transform: 'translateX(-100%)', opacity: 0 },
                    '100%': { transform: 'translateX(0)', opacity: 1 },
                },
                "slide-in-right": {
                    '0%': { transform: 'translateX(100%)', opacity: 0 },
                    '100%': { transform: 'translateX(0)', opacity: 1 },
                },
                "scale-in": {
                    '0%': { transform: 'scale(0.9)', opacity: 0 },
                    '100%': { transform: 'scale(1)', opacity: 1 },
                },
                "bounce-in": {
                    '0%': { transform: 'scale(0.8)', opacity: 0 },
                    '70%': { transform: 'scale(1.05)', opacity: 0.7 },
                    '100%': { transform: 'scale(1)', opacity: 1 },
                },
                "gradient-x": {
                    '0%, 100%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                },
                "float": {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                "pulse-glow": {
                    '0%, 100%': { boxShadow: '0 0 20px rgba(29, 233, 182, 0.3)' },
                    '50%': { boxShadow: '0 0 30px rgba(29, 233, 182, 0.6)' },
                },
            },
            animation: {
                "fade-in": "fade-in 0.6s ease-out",
                "slide-in-left": "slide-in-left 0.6s ease-out",
                "slide-in-right": "slide-in-right 0.6s ease-out",
                "scale-in": "scale-in 0.5s ease-out",
                "bounce-in": "bounce-in 0.8s ease-out",
                "gradient-x": "gradient-x 15s ease infinite",
                "float": "float 3s ease-in-out infinite",
                "pulse-glow": "pulse-glow 2s ease-in-out infinite",
            },
        },
    },
    plugins: [
        require('@tailwindcss/forms'),
        require('@tailwindcss/typography'),
    ],
}