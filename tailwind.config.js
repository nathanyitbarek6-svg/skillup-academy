/* Used only to rebuild tailwind.css (see README.md, "Changing the design"). */
module.exports = {
    darkMode: 'class',
    content: ['./*.html', './*.js'],
    theme: {
        extend: {
            colors: {
                // gold.600 is darkened so small gold text is readable on cream (WCAG AA)
                gold: { 100: '#FFF9E6', 300: '#F3E5AB', 400: '#E6CA65', 500: '#D4AF37', 600: '#8B6508', 700: '#6F5006' },
                cream: { 50: '#FFFFFF', 100: '#FBF8F3', 200: '#F3EFE6', 300: '#E8E1D3' },
                obsidian: { 800: '#18181B', 900: '#0F0F0F', 950: '#070707' }
            },
            fontFamily: {
                sans: ['Inter', 'Noto Sans Ethiopic', 'Noto Sans Arabic', 'sans-serif'],
                serif: ['Cinzel', 'serif']
            }
        }
    }
};
