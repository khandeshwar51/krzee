(function () {
    "use strict";

    // Garment SVG generators (can be recolored based on hex value)
    const teeSVG = (c) => `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M30 20 L15 30 L22 42 L30 38 L30 82 L70 82 L70 38 L78 42 L85 30 L70 20 L60 20 Q50 30 40 20 Z" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/></svg>`;
    const hoodieSVG = (c) => `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M32 22 L16 32 L23 44 L32 40 L32 84 L68 84 L68 40 L77 44 L84 32 L68 22 Q50 34 32 22 Z" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/><path d="M40 22 Q50 40 60 22" fill="none" stroke="${c}" stroke-width="3"/><path d="M46 46 L46 62 M54 46 L54 62" stroke="${c}" stroke-width="2"/></svg>`;
    const kidsTeeSVG = (c) => `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M34 25 L20 33 L26 43 L34 40 L34 80 L66 80 L66 40 L74 43 L80 33 L66 25 L58 25 Q50 33 42 25 Z" fill="none" stroke="${c}" stroke-width="4.5" stroke-linejoin="round"/></svg>`;

    const products = [
        {
            id: 'oversized-tee-black',
            title: 'Oversized Asphalt Tee',
            category: 'oversized',
            price: 1299,
            image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop',
            colorways: [
                { name: 'Asphalt Black', hex: '#121212' },
                { name: 'Hazard Orange', hex: '#FF4B1F' },
                { name: 'Citron Neon', hex: '#D6FF4A' }
            ],
            sizes: ['S', 'M', 'L', 'XL'],
            tag: 'FIT — OVERSIZED',
            shortDesc: 'Relaxed fit with bold streetwear aesthetics for maximum comfort and effortless style.',
            longDesc: 'Engineered for daily urban drops, this tee offers a generous boxy drape and heavy drop-shoulder contours. Perfect for pairing with utility cargo pants or layered streetwear fits.',
            materials: 'Premium branded heavyweight cotton, 240 GSM.',
            care: 'Machine wash cold, inside out. Do not iron directly on graphic. Line dry.',
            isNew: true
        },
        {
            id: 'oversized-tee-white',
            title: 'Oversized Concrete Tee',
            category: 'oversized',
            price: 1299,
            image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop',
            colorways: [
                { name: 'Concrete White', hex: '#F3F1EA' },
                { name: 'Steel Grey', hex: '#6B6D70' }
            ],
            sizes: ['S', 'M', 'L', 'XL'],
            tag: 'FIT — OVERSIZED',
            shortDesc: 'Clean, heavy drape in off-white concrete tone with raw minimalist detailing.',
            longDesc: 'Constructed from pre-shrunk carded cotton, this oversized statement tee features raw shoulder alignments and high stitch counts for long-lasting luxury streetwear rotation.',
            materials: '100% Organic Cotton, 240 GSM.',
            care: 'Wash with similar colors cold. Warm iron only. Air dry recommended.',
            isNew: false
        },
        {
            id: 'regular-tee-concrete',
            title: 'Regular Concrete Tee',
            category: 'regular',
            price: 999,
            image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=600&auto=format&fit=crop',
            colorways: [
                { name: 'Concrete White', hex: '#F3F1EA' },
                { name: 'Asphalt Black', hex: '#121212' }
            ],
            sizes: ['S', 'M', 'L', 'XL'],
            tag: 'FIT — REGULAR',
            shortDesc: 'Timeless everyday essentials crafted with premium fabrics and modern designs.',
            longDesc: 'A flawless daily standard featuring a tailored regular shoulder line and close neck-rib framing. Soft-combed ringspun cotton delivers premium comfort for layering.',
            materials: 'Combed Ringspun Cotton, 180 GSM.',
            care: 'Machine wash warm. Tumble dry medium. Do not bleach.',
            isNew: false
        },
        {
            id: 'regular-tee-steel',
            title: 'Regular Steel Tee',
            category: 'regular',
            price: 999,
            image: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?q=80&w=600&auto=format&fit=crop',
            colorways: [
                { name: 'Steel Grey', hex: '#6B6D70' },
                { name: 'Hazard Orange', hex: '#FF4B1F' }
            ],
            sizes: ['S', 'M', 'L', 'XL'],
            tag: 'FIT — REGULAR',
            shortDesc: 'Refined standard fit in steel charcoal tone with premium textured finish.',
            longDesc: 'Specially dyed for an industrial steel patina finish, this regular-fit tee bridges the gap between classic workwear style and minimal city aesthetics.',
            materials: 'Premium Cotton-Polyester Blend, 190 GSM.',
            care: 'Wash dark colors separately. Machine wash cold. Cool iron if needed.',
            isNew: true
        },
        {
            id: 'kids-tee-citron',
            title: 'Kids Citron Street Tee',
            category: 'kids',
            price: 799,
            image: 'https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?q=80&w=600&auto=format&fit=crop',
            colorways: [
                { name: 'Citron Neon', hex: '#D6FF4A' },
                { name: 'Asphalt Black', hex: '#121212' }
            ],
            sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
            tag: 'FIT — KIDS',
            shortDesc: 'Soft, comfortable, and playful designs made for active young trendsetters.',
            longDesc: 'Let your mini-me lead the pack with this ultra-bright neon citron tee. Designed with durable stitching to survive active play sessions without losing shape.',
            materials: '100% Breathable Ringspun Cotton, 160 GSM.',
            care: 'Machine wash cold. Turn inside out before washing. Do not dry clean.',
            isNew: true
        },
        {
            id: 'kids-tee-hazard',
            title: 'Kids Hazard Orange Tee',
            category: 'kids',
            price: 799,
            image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=600&auto=format&fit=crop',
            colorways: [
                { name: 'Hazard Orange', hex: '#FF4B1F' },
                { name: 'Steel Grey', hex: '#6B6D70' }
            ],
            sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
            tag: 'FIT — KIDS',
            shortDesc: 'High-visibility streetwear look in soft, skin-friendly child-safe fabric.',
            longDesc: 'Boasting the signature KRZEE industrial hazard orange tone, this kids shirt pairs high-vis aesthetic with a ultra-soft interior finish that will not irritate sensitive skin.',
            materials: 'Ultra-Soft Combed Cotton, 160 GSM.',
            care: 'Machine wash warm inside out. Tumble dry low.',
            isNew: false
        },
        {
            id: 'couple-set-street',
            title: 'Couple Street Duo Set',
            category: 'couple',
            price: 2499,
            image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&auto=format&fit=crop',
            colorways: [
                { name: 'Asphalt Black', hex: '#121212' },
                { name: 'Concrete White', hex: '#F3F1EA' }
            ],
            sizes: ['S', 'M', 'L', 'XL'],
            tag: 'FIT — MATCHING SET',
            shortDesc: 'Celebrate your connection with matching outfits designed for unforgettable moments.',
            longDesc: 'A premium pair pack containing two matching t-shirts carrying the signature dual KRZEE print stamps. Designed in matching oversized aesthetics for dual street style.',
            materials: 'Dual Heavyweight Combed Cotton Pack, 220 GSM.',
            care: 'Machine wash cold. Dry inside out in shade. Do not iron prints.',
            isNew: true
        },
        {
            id: 'couple-set-hazard',
            title: 'Couple Hazard Duo Set',
            category: 'couple',
            price: 2499,
            image: 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=600&auto=format&fit=crop',
            colorways: [
                { name: 'Hazard Orange', hex: '#FF4B1F' },
                { name: 'Citron Neon', hex: '#D6FF4A' }
            ],
            sizes: ['S', 'M', 'L', 'XL'],
            tag: 'FIT — MATCHING SET',
            shortDesc: 'Vibrant dual pack set designed to make couples stand out in matching neon aesthetics.',
            longDesc: 'Double down on neon and hazard styles with this coordinate set. Built with double-knit neck lines and custom technical branding on the rear backs.',
            materials: 'Dual Branded Premium Cotton, 230 GSM.',
            care: 'Wash cold inside out. Separate colors. Cool iron only.',
            isNew: false
        },
        {
            id: 'hoodie-asphalt',
            title: 'Heavyweight Asphalt Hoodie',
            category: 'hoodie',
            price: 2199,
            image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop',
            colorways: [
                { name: 'Asphalt Black', hex: '#121212' },
                { name: 'Steel Grey', hex: '#6B6D70' }
            ],
            sizes: ['S', 'M', 'L', 'XL'],
            tag: 'FIT — HOODIE',
            shortDesc: 'Premium hoodies with superior comfort, warmth, and contemporary streetwear appeal.',
            longDesc: 'This luxury oversized hoodie features a double-lined structured hood (no drawstrings, modern tech style) and a hidden side-pocket pouch to maintain a clean front silhouette.',
            materials: 'Premium Cotton-Fleece Blend, 380 GSM.',
            care: 'Dry clean recommended, or machine wash cold gentle cycle. Flat dry.',
            isNew: true
        },
        {
            id: 'hoodie-hazard',
            title: 'Heavyweight Hazard Hoodie',
            category: 'hoodie',
            price: 2199,
            image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600&auto=format&fit=crop',
            colorways: [
                { name: 'Hazard Orange', hex: '#FF4B1F' },
                { name: 'Concrete White', hex: '#F3F1EA' }
            ],
            sizes: ['S', 'M', 'L', 'XL'],
            tag: 'FIT — HOODIE',
            shortDesc: 'Bold statements in premium heavyweight fleece. Engineered for cold drops.',
            longDesc: 'A bright statement hoodie offering supreme warmth and high-density branding embroidery. Completed with ribbed side panelling for elastic flexibility.',
            materials: 'Heavyweight fleece cotton blend, 400 GSM.',
            care: 'Wash inside out in cold water. Do not tumble dry to prevent shrinkage.',
            isNew: false
        }
    ];

    // Expose products and helpers globally
    window.products = products;
    window.teeSVG = teeSVG;
    window.hoodieSVG = hoodieSVG;
    window.kidsTeeSVG = kidsTeeSVG;

})();
