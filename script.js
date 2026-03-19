document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Detailed Perfume Data
    const perfumes = [
        // Previous 6
        {
            name: "Aventus Noir",
            desc: "Inspired by Creed Aventus. A bold blend of pineapple, birch, and musk.",
            price: "4,500",
            category: "men",
            img: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&q=80&w=800"
        },
        {
            name: "Bleu Ocean",
            desc: "Inspired by Bleu de Chanel. Fresh, woody, and irresistibly charismatic.",
            price: "3,800",
            category: "men",
            img: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800"
        },
        {
            name: "Savage Elixir",
            desc: "Inspired by Dior Sauvage. A powerful, spicy, and woody masculine scent.",
            price: "4,200",
            category: "men",
            img: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&q=80&w=800"
        },
        {
            name: "Ruby Rouge 540",
            desc: "Inspired by Baccarat Rouge 540. A luxurious amber floral symphony.",
            price: "5,500",
            category: "unisex",
            img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=800"
        },
        {
            name: "Oud Mystique",
            desc: "Inspired by Tom Ford Oud Wood. Exotic rosewood, cardamom, and rare oud.",
            price: "4,800",
            category: "unisex",
            img: "https://images.unsplash.com/photo-1615634260110-783702bf2abf?auto=format&fit=crop&q=80&w=800"
        },
        {
            name: "Janan Signature",
            desc: "The ultimate Pakistani classic. Oriental, sweet, and majestic.",
            price: "3,200",
            category: "men",
            img: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=800"
        },
        // NEW 6
        {
            name: "Pink Bombshell",
            desc: "Inspired by Victoria's Secret Bombshell. Fruity, floral, confident.",
            price: "3,500",
            category: "women",
            img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800"
        },
        {
            name: "Midnight Opium",
            desc: "Inspired by YSL Black Opium. Addictive coffee, white florals, and vanilla.",
            price: "4,000",
            category: "women",
            img: "https://images.unsplash.com/photo-1628149883584-f1fbdf80299f?auto=format&fit=crop&q=80&w=800"
        },
        {
            name: "Vanilla Tobacco",
            desc: "Inspired by TF Tobacco Vanille. Warm vanilla, cozy spices, sweet tobacco.",
            price: "5,000",
            category: "unisex",
            img: "https://images.unsplash.com/photo-1595535373192-fc8938bcbb98?auto=format&fit=crop&q=80&w=800"
        },
        {
            name: "Silver Peaks",
            desc: "Inspired by Creed Silver Mountain Water. Crisp, icy, and refreshing.",
            price: "4,600",
            category: "men",
            img: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=800"
        },
        {
            name: "Floral Bloom",
            desc: "Inspired by Gucci Bloom. A rich white floral garden blooming with jasmine.",
            price: "3,900",
            category: "women",
            img: "https://images.unsplash.com/photo-1582211594533-268f4f1edcb9?auto=format&fit=crop&q=80&w=800"
        },
        {
            name: "Eros Myth",
            desc: "Inspired by Versace Eros. Mint, green apple, tonka bean, and pure desire.",
            price: "4,100",
            category: "men",
            img: "https://images.unsplash.com/photo-1615634260110-783702bf2abf?auto=format&fit=crop&q=80&w=800"
        }
    ];

    const phoneNumber = "923328474776";
    const productGrid = document.getElementById('productGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('searchInput');

    // Rendering Function
    function renderProducts(collection) {
        productGrid.innerHTML = '';
        if (collection.length === 0) {
            productGrid.innerHTML = '<p style="color:var(--text-muted); text-align:center; grid-column: 1/-1;">No perfumes found matching your criteria.</p>';
            return;
        }

        collection.forEach((perfume, index) => {
            const message = encodeURIComponent(`Hi AuraEssence! I would like to order ${perfume.name} for PKR ${perfume.price}. Please provide me with the details.`);
            const waLink = `https://wa.me/${phoneNumber}?text=${message}`;

            const card = document.createElement('div');
            card.className = 'product-card visible';
            // slight animation staggered
            card.style.animationDelay = `${(index % 4) * 0.1}s`;

            const badgeColorBtn = perfume.category === 'men' ? 'For Men' : perfume.category === 'women' ? 'For Women' : 'Unisex';

            card.innerHTML = `
                <div class="product-tag">${badgeColorBtn}</div>
                <img src="${perfume.img}" alt="${perfume.name}" class="product-img">
                <h3 class="product-title">${perfume.name}</h3>
                <p class="product-desc">${perfume.desc}</p>
                <div class="product-price">Rs. ${perfume.price}</div>
                <a href="${waLink}" class="buy-btn" target="_blank">
                    <i class="fa-brands fa-whatsapp"></i> Buy Now
                </a>
            `;
            productGrid.appendChild(card);
        });
    }

    // Initial render
    renderProducts(perfumes);

    // Filtering Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            const filterValue = e.target.getAttribute('data-filter');
            filterAndSearch(filterValue, searchInput.value.toLowerCase());
        });
    });

    // Searching Logic
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
        filterAndSearch(activeFilter, searchTerm);
    });

    function filterAndSearch(category, searchTerm) {
        let filtered = perfumes;
        if (category !== 'all') {
            filtered = filtered.filter(p => p.category === category);
        }
        if (searchTerm) {
            filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm) || p.desc.toLowerCase().includes(searchTerm));
        }
        renderProducts(filtered);
    }

    // Scroll Reveal Animation (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible', 'show');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe hidden elements (Features, Reviews)
    document.querySelectorAll('.hidden').forEach(el => {
        observer.observe(el);
    });
});
