/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				church: {
					navy: {
						50: '#f8fafc',
						100: '#f1f5f9',
						200: '#e2e8f0',
						300: '#cbd5e1',
						400: '#94a3b8',
						500: '#64748b',
						600: '#475569',
						700: '#334155',
						800: '#1e293b',
						900: '#0f172a',
						950: '#0b0f19', // Calming dark midnight
					},
					gold: {
						50: '#fdfbf7',
						100: '#fbf7ed',
						200: '#f4ebd2',
						300: '#ebd9ab',
						400: '#e1c37d',
						500: '#d4a34b', // Warm, premium gold
						600: '#b88437',
						700: '#95652b',
						800: '#754b23',
						900: '#5c391d',
					},
					cream: {
						50: '#fdfdfb',
						100: '#faf9f5', // Warm cream background
						200: '#f3f1e8',
						300: '#e7e3d4',
						400: '#d3cbb4',
					},
					sage: {
						50: '#f4f7f6',
						500: '#7c9d96', // Calming peace green
						800: '#3f5e56',
					}
				}
			},
			fontFamily: {
				sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
				serif: ['Playfair Display', 'Georgia', 'serif'],
			},
			boxShadow: {
				'glass-sm': '0 2px 8px 0 rgba(15, 23, 42, 0.04)',
				'glass': '0 8px 32px 0 rgba(15, 23, 42, 0.06)',
				'glass-gold': '0 8px 32px 0 rgba(212, 163, 75, 0.1)',
			},
			animation: {
				'fade-in': 'fadeIn 0.8s ease-out forwards',
				'fade-in-up': 'fadeInUp 1s ease-out forwards',
				'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
			},
			keyframes: {
				fadeIn: {
					'0%': { opacity: '0' },
					'100%': { opacity: '1' },
				},
				fadeInUp: {
					'0%': { opacity: '0', transform: 'translateY(20px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
			}
		},
	},
	plugins: [],
}
