import { CodeTemplate } from './types';

export const RAZOR_TEMPLATES: CodeTemplate[] = [
  {
    fileName: '_Layout.cshtml',
    language: 'cshtml',
    description: 'The master layout view containing meta headers, Bootstrap 5 CDN, theme initialization javascript, unified navbar, footer, and @RenderBody().',
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>@ViewData["Title"] - TechStore</title>
    
    <!-- Bootstrap 5 CDN -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-T3c6CoIi6uLrA9TneNEoa7RxnatzjcDSCmG1MXxSR1GAsXEV/Dwwykc2MPK8M2HN" crossorigin="anonymous">
    
    <!-- Lucide Icons (or Bootstrap Icons) -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css">
    
    <!-- Google Fonts: Inter & Space Grotesk -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">

    <!-- Custom Style Sheet -->
    <style>
        body {
            font-family: 'Inter', sans-serif;
            transition: background-color 0.3s ease, color 0.3s ease;
        }
        h1, h2, h3, h4, h5, h6, .display-font {
            font-family: 'Space Grotesk', sans-serif;
        }
        .hero-banner {
            background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
            border-radius: 1.5rem;
        }
        [data-bs-theme="light"] .hero-banner {
            background: linear-gradient(135deg, #f1f5f9 0%, #cbd5e1 100%);
        }
        .product-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            border: 1px solid rgba(0,0,0,0.08);
        }
        [data-bs-theme="dark"] .product-card {
            border: 1px solid rgba(255,255,255,0.08);
        }
        .product-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 12px 24px rgba(0,0,0,0.1);
        }
        .nav-link.active-route {
            font-weight: 600;
            color: var(--bs-primary) !important;
        }
    </style>
</head>
<body>
    <!-- Theme Initializer script (stops style flickering) -->
    <script>
        const getSavedTheme = () => {
            const saved = localStorage.getItem('theme-preference');
            if (saved) return saved;
            return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        };
        document.documentElement.setAttribute('data-bs-theme', getSavedTheme());
    </script>

    <header>
        <!-- Navbar -->
        <nav class="navbar navbar-expand-lg border-bottom py-3">
            <div class="container">
                <a class="navbar-brand d-flex align-items-center fw-bold text-primary gap-2 fs-4" href="@Url.Action("Index", "Home")">
                    <i class="bi bi-cpu"></i>
                    <span>TechStore</span>
                </a>
                
                <button class="navbar-collapse-toggler navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar" aria-controls="mainNavbar" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>

                <div class="collapse navbar-collapse" id="mainNavbar">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4 gap-2">
                        <li class="nav-item">
                            <a class="nav-link @(ViewContext.RouteData.Values["action"]?.ToString() == "Index" && ViewContext.RouteData.Values["controller"]?.ToString() == "Home" ? "active text-primary fw-semibold" : "")" href="@Url.Action("Index", "Home")">Home</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link @(ViewContext.RouteData.Values["controller"]?.ToString() == "Shop" ? "active text-primary fw-semibold" : "")" href="@Url.Action("Index", "Shop")">Shop</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link @(ViewContext.RouteData.Values["action"]?.ToString() == "About" ? "active text-primary fw-semibold" : "")" href="@Url.Action("About", "Home")">About</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link @(ViewContext.RouteData.Values["action"]?.ToString() == "Contact" ? "active text-primary fw-semibold" : "")" href="@Url.Action("Contact", "Home")">Contact</a>
                        </li>
                    </ul>

                    <!-- Right Controls -->
                    <div class="d-flex align-items-center gap-3">
                        <!-- Theme Toggle Button -->
                        <button id="themeToggleBtn" class="btn btn-outline-secondary border-0 rounded-circle py-1 px-2 mb-0" title="Toggle Dark/Light Mode">
                            <i id="themeToggleIcon" class="bi bi-moon-stars fs-5"></i>
                        </button>

                        <!-- Search Bar Form -->
                        <form action="@Url.Action("Index", "Shop")" method="get" class="d-none d-md-flex position-relative">
                            <input class="form-control rounded-pill pe-5" type="search" name="search" placeholder="Search tech..." aria-label="Search">
                            <button class="btn border-0 position-absolute end-0 top-0 h-100 px-3 py-1 text-secondary" type="submit">
                                <i class="bi bi-search"></i>
                            </button>
                        </form>

                        <!-- Cart Button -->
                        <a href="@Url.Action("Cart", "Shop")" class="btn btn-outline-primary rounded-pill px-3 position-relative d-flex align-items-center gap-2">
                            <i class="bi bi-bag"></i>
                            <span class="d-none d-lg-inline">Cart</span>
                            <span class="badge bg-primary text-white rounded-pill">3</span>
                        </a>

                        <!-- Auth Switch -->
                        <div class="d-flex gap-2">
                            <a href="@Url.Action("Login", "Account")" class="btn btn-link link-body-wrapper text-decoration-none px-2 py-1 text-secondary">Sign In</a>
                            <a href="@Url.Action("Register", "Account")" class="btn btn-primary rounded-pill px-3 py-1">Sign Up</a>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    </header>

    <main role="main" class="pb-5">
        @RenderBody()
    </main>

    <!-- Footer -->
    <footer class="border-top py-5 bg-body-tertiary">
        <div class="container">
            <div class="row g-4">
                <div class="col-lg-4">
                    <a class="fw-bold text-primary d-flex align-items-center gap-2 fs-5 mb-3 text-decoration-none" href="#">
                        <i class="bi bi-cpu"></i>
                        <span>TechStore</span>
                    </a>
                    <p class="text-secondary small max-width-xs">
                        Next-generation electronics designed with performance, sustainability, and master craftsmanship in mind. Experience the future today.
                    </p>
                    <div class="d-flex gap-3 mt-4">
                        <a href="#" class="text-secondary hover:text-primary fs-5"><i class="bi bi-twitter-x"></i></a>
                        <a href="#" class="text-secondary hover:text-primary fs-5"><i class="bi bi-instagram"></i></a>
                        <a href="#" class="text-secondary hover:text-primary fs-5"><i class="bi bi-facebook"></i></a>
                        <a href="#" class="text-secondary hover:text-primary fs-5"><i class="bi bi-github"></i></a>
                    </div>
                </div>
                
                <div class="col-6 col-md-3 col-lg-2">
                    <h6 class="fw-bold mb-3">Shop</h6>
                    <ul class="list-unstyled d-grid gap-2 small">
                        <li><a href="@Url.Action("Index", "Shop", new { category = "Laptops" })" class="text-secondary text-decoration-none">Laptops</a></li>
                        <li><a href="@Url.Action("Index", "Shop", new { category = "Phones" })" class="text-secondary text-decoration-none">Smartphones</a></li>
                        <li><a href="@Url.Action("Index", "Shop", new { category = "Audio" })" class="text-secondary text-decoration-none">Audio Devices</a></li>
                        <li><a href="@Url.Action("Index", "Shop", new { category = "Wearables" })" class="text-secondary text-decoration-none">Smart Wearables</a></li>
                    </ul>
                </div>

                <div class="col-6 col-md-3 col-lg-2">
                    <h6 class="fw-bold mb-3">Company</h6>
                    <ul class="list-unstyled d-grid gap-2 small">
                        <li><a href="@Url.Action("About", "Home")" class="text-secondary text-decoration-none">About Us</a></li>
                        <li><a href="@Url.Action("Careers", "Home")" class="text-secondary text-decoration-none">Careers</a></li>
                        <li><a href="#" class="text-secondary text-decoration-none">Sustainability</a></li>
                        <li><a href="@Url.Action("Contact", "Home")" class="text-secondary text-decoration-none">Contact Us</a></li>
                    </ul>
                </div>

                <div class="col-12 col-md-6 col-lg-4">
                    <h6 class="fw-bold mb-3">Subscribe to Newsletter</h6>
                    <p class="text-secondary small mb-3">Get the latest technical releases and private discount notifications.</p>
                    <form class="d-flex gap-2">
                        <input type="email" class="form-control rounded-pill" placeholder="Your email address" required />
                        <button class="btn btn-primary rounded-pill px-4" type="submit">Join</button>
                    </form>
                </div>
            </div>
            
            <div class="border-top mt-5 pt-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
                <span class="text-secondary small">&copy; @DateTime.Now.Year TechStore Inc. All rights reserved.</span>
                <div class="d-flex gap-3 small text-secondary">
                    <a href="#" class="text-decoration-none link-secondary">Privacy Policy</a>
                    <span>&bull;</span>
                    <a href="#" class="text-decoration-none link-secondary">Terms of Service</a>
                </div>
            </div>
        </div>
    </footer>

    <!-- Bootstrap 5 JS Bundle with Popper -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js" integrity="sha384-C6RzsynM9kWDrMNeT87bh95OGNyZPhcTNXj1NW7RuBCsyN/o0jlpcV8Qyq46cDfL" crossorigin="anonymous"></script>

    <!-- Theme Switcher Logics -->
    <script>
        const btn = document.getElementById('themeToggleBtn');
        const icon = document.getElementById('themeToggleIcon');

        const updateBtnIcon = (theme) => {
            if (theme === 'dark') {
                icon.className = 'bi bi-sun fs-5';
            } else {
                icon.className = 'bi bi-moon-stars fs-5';
            }
        };

        // Initialize button icon
        updateBtnIcon(document.documentElement.getAttribute('data-bs-theme'));

        btn.addEventListener('click', () => {
            let current = document.documentElement.getAttribute('data-bs-theme');
            let next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-bs-theme', next);
            localStorage.setItem('theme-preference', next);
            updateBtnIcon(next);
        });
    </script>
</body>
</html>`
  },
  {
    fileName: 'Home/Index.cshtml',
    language: 'cshtml',
    description: 'Home page layout: Hero showcase card, dynamic categorical grid, featured slider, and interactive benefits panel.',
    code: `@{
    ViewData["Title"] = "Premium Electronics Store";
}
@model IEnumerable<ElectroMvc.Models.Product>

<div class="container mt-4">
    <!-- Hero Segment -->
    <div class="hero-banner p-4 p-md-5 mb-5 text-body-emphasis align-items-center shadow-sm">
        <div class="row align-items-center g-4">
            <div class="col-lg-6">
                <span class="badge bg-primary px-3 py-2 rounded-pill mb-3 text-uppercase tracking-wider">Summer Release 2026</span>
                <h1 class="display-3 fw-bold tracking-tight mb-3">Redefining Tech Craftsmanship</h1>
                <p class="lead mb-4 text-secondary">
                    Discover precision-engineered electronics that push boundaries. Built with cutting-edge materials and premium architectures.
                </p>
                <div class="d-flex flex-wrap gap-3">
                    <a href="@Url.Action("Index", "Shop")" class="btn btn-primary btn-lg rounded-pill px-4">
                        <i class="bi bi-bag-dash me-2"></i>Explore Shop
                    </a>
                    <a href="@Url.Action("About", "Home")" class="btn btn-outline-secondary btn-lg rounded-pill px-4">
                        Learn Innovation
                    </a>
                </div>
            </div>
            <div class="col-lg-6 text-center d-none d-lg-block">
                <!-- Premium Hero Product Placeholder -->
                <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80" 
                     class="img-fluid rounded-3 shadow-lg" alt="Featured Product" style="max-height: 400px; object-fit: cover;" />
            </div>
        </div>
    </div>

    <!-- Interactive Features Panel -->
    <div class="row g-4 mb-5 text-center">
        <div class="col-md-4">
            <div class="card h-100 p-4 rounded-4 border-0 bg-body-tertiary">
                <div class="text-primary fs-1 mb-2"><i class="bi bi-truck"></i></div>
                <h5 class="fw-bold">Free Expedited Delivery</h5>
                <p class="text-secondary small mb-0">Complimentary 2-day delivery on all domestic orders over $150.</p>
            </div>
        </div>
        <div class="col-md-4">
            <div class="card h-100 p-4 rounded-4 border-0 bg-body-tertiary">
                <div class="text-primary fs-1 mb-2"><i class="bi bi-shield-check"></i></div>
                <h5 class="fw-bold">2-Year Solid Shield Warranty</h5>
                <p class="text-secondary small mb-0">Full coverage for manufacturing discrepancies, with instant swaps.</p>
            </div>
        </div>
        <div class="col-md-4">
            <div class="card h-100 p-4 rounded-4 border-0 bg-body-tertiary">
                <div class="text-primary fs-1 mb-2"><i class="bi bi-infinity"></i></div>
                <h5 class="fw-bold">Circular Recycle Program</h5>
                <p class="text-secondary small mb-0">Trade in your previous hardware models for certified system credits.</p>
            </div>
        </div>
    </div>

    <!-- Category Highlight Grid -->
    <div class="mb-5">
        <div class="d-flex justify-content-between align-items-end mb-4">
            <div>
                <h2 class="fw-bold mb-1">Browse Specialties</h2>
                <p class="text-secondary mb-0">Discover state-of-the-art product families.</p>
            </div>
        </div>
        
        <div class="row g-3">
            <div class="col-6 col-md-4 col-lg-2">
                <a href="@Url.Action("Index", "Shop", new { category = "Laptops" })" class="card h-100 border-0 p-3 text-center text-decoration-none bg-body-tertiary rounded-4">
                    <i class="bi bi-laptop text-primary fs-2 mb-2"></i>
                    <span class="fw-medium text-body">Laptops & PCs</span>
                </a>
            </div>
            <div class="col-6 col-md-4 col-lg-2">
                <a href="@Url.Action("Index", "Shop", new { category = "Phones" })" class="card h-100 border-0 p-3 text-center text-decoration-none bg-body-tertiary rounded-4">
                    <i class="bi bi-phone text-primary fs-2 mb-2"></i>
                    <span class="fw-medium text-body">Smartphones</span>
                </a>
            </div>
            <div class="col-6 col-md-4 col-lg-2">
                <a href="@Url.Action("Index", "Shop", new { category = "Audio" })" class="card h-100 border-0 p-3 text-center text-decoration-none bg-body-tertiary rounded-4">
                    <i class="bi bi-headphones text-primary fs-2 mb-2"></i>
                    <span class="fw-medium text-body">Audio Labs</span>
                </a>
            </div>
            <div class="col-6 col-md-4 col-lg-2">
                <a href="@Url.Action("Index", "Shop", new { category = "Wearables" })" class="card h-100 border-0 p-3 text-center text-decoration-none bg-body-tertiary rounded-4">
                    <i class="bi bi-watch text-primary fs-2 mb-2"></i>
                    <span class="fw-medium text-body">Wearables</span>
                </a>
            </div>
            <div class="col-6 col-md-4 col-lg-2">
                <a href="@Url.Action("Index", "Shop", new { category = "Gaming" })" class="card h-100 border-0 p-3 text-center text-decoration-none bg-body-tertiary rounded-4">
                    <i class="bi bi-controller text-primary fs-2 mb-2"></i>
                    <span class="fw-medium text-body">Gaming Gear</span>
                </a>
            </div>
            <div class="col-6 col-md-4 col-lg-2">
                <a href="@Url.Action("Index", "Shop")" class="card h-100 border-0 p-3 text-center text-decoration-none bg-body-tertiary rounded-4">
                    <i class="bi bi-grid-fill text-primary fs-2 mb-2"></i>
                    <span class="fw-medium text-body">All Catalogs</span>
                </a>
            </div>
        </div>
    </div>

    <!-- Featured Products Loop -->
    <div class="mb-5">
        <div class="d-flex justify-content-between align-items-end mb-4">
            <div>
                <h2 class="fw-bold mb-1">Featured Innovations</h2>
                <p class="text-secondary mb-0">Our absolute finest products selected this season.</p>
            </div>
            <a href="@Url.Action("Index", "Shop")" class="btn btn-link text-primary text-decoration-none fw-semibold">
                See all products <i class="bi bi-arrow-right"></i>
            </a>
        </div>

        <div class="row g-4">
            @foreach (var item in Model)
            {
                <div class="col-6 col-md-4 col-lg-3">
                    <div class="card h-100 product-card rounded-4 bg-body overflow-hidden">
                        <div class="position-relative">
                            <!-- New label -->
                            @if (item.IsNew)
                            {
                                <span class="badge bg-success position-absolute top-3 start-3 rounded-pill px-3 py-1">NEW</span>
                            }
                            <img src="@item.Image" class="card-img-top p-3 rounded-5" alt="@item.Name" style="height: 220px; object-fit: contain;">
                        </div>
                        <div class="card-body d-flex flex-column pt-1">
                            <span class="text-secondary small fw-medium text-uppercase">@item.Category</span>
                            <h6 class="card-title fw-bold my-2 text-truncate">@item.Name</h6>
                            
                            <!-- Stars -->
                            <div class="d-flex align-items-center text-warning gap-1 mb-3 small">
                                <i class="bi bi-star-fill"></i>
                                <span class="text-body ms-1 small fw-medium">@item.Rating</span>
                                <span class="text-secondary ms-1 small">(@item.ReviewsCount)</span>
                            </div>

                            <div class="mt-auto d-flex align-items-center justify-content-between">
                                <div>
                                    <span class="h5 fw-bold mb-0">@item.Price.ToString("C")</span>
                                    @if(item.OriginalPrice > item.Price)
                                    {
                                        <div class="text-decoration-line-through text-secondary small">@item.OriginalPrice.Value.ToString("C")</div>
                                    }
                                </div>
                                <a href="@Url.Action("Details", "Shop", new { id = item.Id })" class="btn btn-outline-primary btn-sm rounded-circle p-2" title="View details">
                                    <i class="bi bi-chevron-right fs-6"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            }
        </div>
    </div>
</div>`
  },
  {
    fileName: 'Shop/Index.cshtml',
    language: 'cshtml',
    description: 'Shop Catalog view with sidebar filtering, grid layouts, search binders, sorting inputs, and responsive layout adapters.',
    code: `@{
    ViewData["Title"] = "Exquisite Electronics Catalog";
}
@model IEnumerable<ElectroMvc.Models.Product>

<div class="container mt-4">
    <div class="row g-4">
        <!-- Sidebar Filters Column (Hidden on mobile) -->
        <div class="col-lg-3 d-none d-lg-block">
            <div class="card border-0 bg-body-tertiary rounded-4 p-4 sticky-top" style="top: 2rem;">
                <h5 class="fw-bold mb-4">Filters</h5>
                
                <!-- Category filtering parameters -->
                <div class="mb-4">
                    <h6 class="fw-bold mb-3 small text-uppercase text-secondary">Categories</h6>
                    <div class="d-grid gap-2">
                        <a href="@Url.Action("Index", new { category = "" })" class="btn btn-sm text-start py-1 px-2 rounded @(string.IsNullOrEmpty(ViewBag.CurrentCategory) ? "btn-primary" : "btn-light")">All Products</a>
                        <a href="@Url.Action("Index", new { category = "Laptops" })" class="btn btn-sm text-start py-1 px-2 rounded @(ViewBag.CurrentCategory == "Laptops" ? "btn-primary" : "btn-light")">Laptops & PCs</a>
                        <a href="@Url.Action("Index", new { category = "Phones" })" class="btn btn-sm text-start py-1 px-2 rounded @(ViewBag.CurrentCategory == "Phones" ? "btn-primary" : "btn-light")">Smartphones</a>
                        <a href="@Url.Action("Index", new { category = "Audio" })" class="btn btn-sm text-start py-1 px-2 rounded @(ViewBag.CurrentCategory == "Audio" ? "btn-primary" : "btn-light")">Audio Labs</a>
                        <a href="@Url.Action("Index", new { category = "Wearables" })" class="btn btn-sm text-start py-1 px-2 rounded @(ViewBag.CurrentCategory == "Wearables" ? "btn-primary" : "btn-light")">Smart Wearables</a>
                        <a href="@Url.Action("Index", new { category = "Gaming" })" class="btn btn-sm text-start py-1 px-2 rounded @(ViewBag.CurrentCategory == "Gaming" ? "btn-primary" : "btn-light")">Gaming Gear</a>
                    </div>
                </div>

                <!-- Price range filter mockup -->
                <div class="mb-4">
                    <h6 class="fw-bold mb-3 small text-uppercase text-secondary">Price Range</h6>
                    <label class="form-label d-flex justify-content-between small">
                        <span>Max Price:</span>
                        <span class="fw-semibold text-primary" id="priceLabel">$1,500</span>
                    </label>
                    <input type="range" class="form-range" min="50" max="1500" step="50" value="1500" id="priceRange" />
                </div>

                <!-- Stock availability toggles -->
                <div class="mb-4">
                    <h6 class="fw-bold mb-3 small text-uppercase text-secondary">Availability</h6>
                    <div class="form-check mb-2">
                        <input class="form-check-input" type="checkbox" id="checkInStock" checked />
                        <label class="form-check-label small" for="checkInStock">In Stock Only</label>
                    </div>
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="checkDiscount" />
                        <label class="form-check-label small" for="checkDiscount">On Sale</label>
                    </div>
                </div>

                <button class="btn btn-primary rounded-pill w-100 py-2 mt-2">Apply Settings</button>
            </div>
        </div>

        <!-- Main Products Grid -->
        <div class="col-lg-9">
            <!-- Header Filter Bar -->
            <div class="d-flex flex-wrap gap-3 justify-content-between align-items-center bg-body-tertiary p-3 rounded-4 mb-4">
                <div class="d-flex align-items-center gap-2">
                    <span class="text-secondary small">Showing</span>
                    <span class="fw-semibold text-body small">@Model.Count() Products</span>
                    @if(!string.IsNullOrEmpty(ViewBag.CurrentCategory)) {
                        <span class="badge bg-primary">Category: @ViewBag.CurrentCategory</span>
                    }
                </div>

                <div class="d-flex align-items-center gap-2">
                    <label class="text-secondary small text-nowrap" for="sortSelect">Sort By:</label>
                    <select class="form-select form-select-sm rounded-pill" id="sortSelect" style="width: 160px;">
                        <option value="featured">Featured First</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="rating">Top Rated</option>
                    </select>
                </div>
            </div>

            <!-- Products loop rendering -->
            <div class="row g-4">
                @if(!Model.Any()) {
                    <div class="col-12 text-center py-5">
                        <i class="bi bi-inbox fs-1 text-secondary mb-3 d-block"></i>
                        <h4 class="fw-bold">No Products Found</h4>
                        <p class="text-secondary">Try adjusting your filters or search keywords.</p>
                    </div>
                } else {
                    foreach (var item in Model) {
                        <div class="col-12 col-md-6 col-lg-4">
                            <div class="card h-100 product-card rounded-4 bg-body overflow-hidden">
                                <div class="position-relative">
                                    @if (item.OriginalPrice > item.Price) {
                                        <span class="badge bg-danger position-absolute top-3 start-3 rounded-pill px-3 py-1">SALE</span>
                                    }
                                    <img src="@item.Image" class="card-img-top p-3 rounded-5" alt="@item.Name" style="height: 180px; object-fit: contain;" />
                                </div>
                                <div class="card-body d-flex flex-column">
                                    <span class="text-secondary small fw-medium text-uppercase">@item.Category</span>
                                    <h6 class="card-title fw-bold my-2 text-truncate" title="@item.Name">
                                        <a href="@Url.Action("Details", "Shop", new { id = item.Id })" class="text-body text-decoration-none">@item.Name</a>
                                    </h6>
                                    
                                    <!-- Stars -->
                                    <div class="d-flex align-items-center text-warning gap-1 mb-3 small">
                                        <i class="bi bi-star-fill"></i>
                                        <span class="text-body ms-1 small fw-semibold">@item.Rating</span>
                                        <span class="text-secondary ms-1 small">(@item.ReviewsCount)</span>
                                    </div>

                                    <div class="mt-auto d-flex align-items-center justify-content-between">
                                        <div>
                                            <span class="h5 fw-bold mb-0">@item.Price.ToString("C")</span>
                                            @if(item.OriginalPrice > item.Price) {
                                                <div class="text-decoration-line-through text-secondary small">@item.OriginalPrice.Value.ToString("C")</div>
                                            }
                                        </div>
                                        <a href="@Url.Action("Details", "Shop", new { id = item.Id })" class="btn btn-primary rounded-pill px-3 btn-sm">
                                            Buy <i class="bi bi-cart-plus ms-1"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    }
                }
            </div>
        </div>
    </div>
</div>

<script>
    // Real-time UI updates for Sidebar controls in production code
    const slider = document.getElementById('priceRange');
    if (slider) {
        slider.addEventListener('input', (e) => {
            document.getElementById('priceLabel').innerText = '$' + e.target.value;
        });
    }
</script>`
  },
  {
    fileName: 'Shop/Details.cshtml',
    language: 'cshtml',
    description: 'Product Detail page showcasing multipanel specs, interactive review tallies, cart insertion hooks, and technical specifications.',
    code: `@{
    ViewData["Title"] = Model.Name;
}
@model ElectroMvc.Models.Product

<div class="container mt-4">
    <!-- Breadcrumbs Navigation -->
    <nav class="mb-4" aria-label="breadcrumb">
        <ol class="breadcrumb bg-transparent p-0">
            <li class="breadcrumb-item"><a href="@Url.Action("Index", "Home")" class="text-decoration-none">Home</a></li>
            <li class="breadcrumb-item"><a href="@Url.Action("Index", "Shop")" class="text-decoration-none">Shop</a></li>
            <li class="breadcrumb-item active text-secondary" aria-current="page">@Model.Category</li>
        </ol>
    </nav>

    <div class="row g-5 mb-5">
        <!-- Interactive Gallery Component (Column Left) -->
        <div class="col-lg-6">
            <div class="card border-0 bg-transparent">
                <!-- Large Active Image -->
                <div class="bg-body-tertiary p-4 rounded-4 mb-3 d-flex justify-content-center align-items-center" style="min-height: 380px;">
                    <img id="mainProductImage" src="@Model.Image" class="img-fluid rounded-3" alt="@Model.Name" style="max-height: 380px; object-fit: contain;" />
                </div>
                
                <!-- Secondary Galleries -->
                <div class="row g-2">
                    <div class="col-3">
                        <img src="@Model.Image" class="img-thumbnail rounded-3 p-2 bg-body-tertiary border-0 cursor-pointer" onclick="swapImage(this.src)" style="height: 70px; object-fit: contain;" />
                    </div>
                    @if (Model.Gallery != null) {
                        foreach (var thumb in Model.Gallery) {
                            <div class="col-3">
                                <img src="@thumb" class="img-thumbnail rounded-3 p-2 bg-body-tertiary border-0 cursor-pointer" onclick="swapImage(this.src)" style="height: 70px; object-fit: contain;" />
                            </div>
                        }
                    }
                </div>
            </div>
        </div>

        <!-- Product Purchase Options & Summary (Column Right) -->
        <div class="col-lg-6">
            <span class="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 rounded-pill text-uppercase mb-3">@Model.Category</span>
            <h1 class="fw-bold mb-2">@Model.Name</h1>
            
            <div class="d-flex align-items-center gap-3 mb-4">
                <div class="text-warning d-flex align-items-center gap-1">
                    <i class="bi bi-star-fill"></i>
                    <span class="text-body fw-bold ms-1">@Model.Rating</span>
                </div>
                <span class="text-secondary small">&bull;</span>
                <span class="text-secondary small"><i class="bi bi-chat-left-dots me-1"></i>@Model.ReviewsCount Reviews</span>
                <span class="text-secondary small">&bull;</span>
                @if (Model.StockStatus == "In Stock") {
                    <span class="text-success fw-medium small"><i class="bi bi-check-circle-fill me-1"></i>In Stock</span>
                } else if (Model.StockStatus == "Low Stock") {
                    <span class="text-warning fw-medium small"><i class="bi bi-exclamation-triangle-fill me-1"></i>Low Stock</span>
                } else {
                    <span class="text-danger fw-medium small"><i class="bi bi-x-circle-fill me-1"></i>Out of Stock</span>
                }
            </div>

            <!-- Price module -->
            <div class="bg-body-tertiary p-4 rounded-4 mb-4">
                <div class="d-flex align-items-baseline gap-2 mb-2">
                    <span class="h1 fw-bold text-primary mb-0">@Model.Price.ToString("C")</span>
                    @if (Model.OriginalPrice > Model.Price) {
                        <span class="text-decoration-line-through text-secondary h4 mb-0">@Model.OriginalPrice.Value.ToString("C")</span>
                        <span class="badge bg-danger rounded-pill px-2 py-1 ms-2 small">Save @((Model.OriginalPrice.Value - Model.Price).ToString("C"))</span>
                    }
                </div>
                <p class="text-secondary mb-0">@Model.Description</p>
            </div>

            <!-- Specifications Feature checklist (Bullet List) -->
            <div class="mb-4">
                <h6 class="fw-bold mb-3 text-uppercase small text-secondary">Key Features</h6>
                <ul class="list-unstyled d-grid gap-2">
                    @foreach (var feature in Model.Features) {
                        <li class="small text-body d-flex align-items-start gap-2">
                            <i class="bi bi-check2-circle text-primary mt-1 fs-6"></i>
                            <span>@feature</span>
                        </li>
                    }
                </ul>
            </div>

            <!-- Buy Buttons Form block -->
            <form action="@Url.Action("AddToCart", "Shop")" method="post" class="mt-4">
                @Html.AntiForgeryToken()
                <input type="hidden" name="productId" value="@Model.Id" />
                
                <div class="row g-3">
                    <div class="col-md-4 col-4">
                        <label class="form-label small text-secondary">Quantity</label>
                        <select name="quantity" class="form-select form-select-lg rounded-pill" style="min-width: 80px;">
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                        </select>
                    </div>
                    <div class="col-md-8 col-8 d-flex align-items-end">
                        <button type="submit" class="btn btn-primary btn-lg rounded-pill w-100 py-3 d-flex align-items-center justify-content-center gap-2" @(Model.StockStatus == "Out of Stock" ? "disabled" : "")>
                            <i class="bi bi-bag-plus"></i> Add to Shopping Cart
                        </button>
                    </div>
                </div>
            </form>
        </div>
    </div>

    <!-- Info Tabs (Specifications vs Reviews) -->
    <div class="mb-5">
        <ul class="nav nav-tabs border-bottom mb-4" id="detailTabs" role="tablist">
            <li class="nav-item" role="presentation">
                <button class="nav-link active fw-semibold" id="specs-tab" data-bs-toggle="tab" data-bs-target="#specs-pane" type="button" role="tab" aria-controls="specs-pane" aria-selected="true">Specifications</button>
            </li>
            <li class="nav-item" role="presentation">
                <button class="nav-link fw-semibold" id="reviews-tab" data-bs-toggle="tab" data-bs-target="#reviews-pane" type="button" role="tab" aria-controls="reviews-pane" aria-selected="false">Customer Reviews</button>
            </li>
        </ul>

        <div class="tab-content" id="detailTabsContent">
            <!-- Specifications Module -->
            <div class="tab-pane fade show active text-body" id="specs-pane" role="tabpanel" aria-labelledby="specs-tab" tabindex="0">
                <div class="card border-0 bg-body-tertiary rounded-4 p-4">
                    <div class="row g-4">
                        @foreach (var spec in Model.Specs) {
                            <div class="col-sm-6">
                                <div class="py-2 border-bottom d-flex justify-content-between">
                                    <span class="text-secondary fw-medium">@spec.Label</span>
                                    <span class="fw-semibold">@spec.Value</span>
                                </div>
                            </div>
                        }
                    </div>
                </div>
            </div>

            <!-- Reviews Module -->
            <div class="tab-pane fade" id="reviews-pane" role="tabpanel" aria-labelledby="reviews-tab" tabindex="0">
                <div class="d-grid gap-4">
                    <!-- Average scoring statistics -->
                    <div class="card p-4 rounded-4 border-0 bg-body-tertiary">
                        <div class="row align-items-center g-3">
                            <div class="col-sm-4 text-center border-end">
                                <h1 class="display-3 fw-bold mb-0">@Model.Rating</h1>
                                <div class="text-warning my-2">
                                    <i class="bi bi-star-fill"></i>
                                    <i class="bi bi-star-fill"></i>
                                    <i class="bi bi-star-fill"></i>
                                    <i class="bi bi-star-fill"></i>
                                    <i class="bi bi-star-half"></i>
                                </div>
                                <span class="text-secondary small">Product Rating</span>
                            </div>
                            <div class="col-sm-8 text-center text-sm-start px-sm-4">
                                <h5 class="fw-bold">We value your review</h5>
                                <p class="text-secondary mb-3 small">Tell us how your system performs! Earn system points on certified reviews.</p>
                                <button class="btn btn-outline-primary rounded-pill btn-sm">Write Review</button>
                            </div>
                        </div>
                    </div>

                    <!-- Verified client feedback lists -->
                    <div class="d-grid gap-3">
                        <div class="p-4 rounded-4 border-0 bg-body-tertiary">
                            <div class="d-flex justify-content-between align-items-start mb-2">
                                <div>
                                    <h6 class="fw-bold mb-0">Alex Carter</h6>
                                    <small class="text-secondary">Verified purchaser &bull; 2026-05-12</small>
                                </div>
                                <span class="text-warning"><i class="bi bi-star-fill me-1"></i>5.0</span>
                            </div>
                            <p class="text-secondary mb-0 small">"This electronics element exceeds my expectation threshold! Beautiful design, solid thermal performance, and works perfectly in dual-display docks."</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<script>
    function swapImage(src) {
        const main = document.getElementById('mainProductImage');
        if (main) main.src = src;
    }
</script>`
  },
  {
    fileName: 'Home/About.cshtml',
    language: 'cshtml',
    description: 'Beautiful company details view with metrics dashboards, mission statements, and high-quality team directories.',
    code: `@{
    ViewData["Title"] = "About TechStore";
}

<div class="container mt-4">
    <!-- Brand Mission Header -->
    <div class="text-center py-5 min-height-xs d-flex flex-column justify-content-center">
        <span class="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 rounded-pill text-uppercase mb-3 d-inline-block mx-auto">Our Mission</span>
        <h1 class="display-4 fw-bold mb-3">Pioneering Next-Gen Engineering</h1>
        <p class="lead text-secondary max-width-md mx-auto" style="max-width: 720px;">
            We craft sustainable, extreme-performance electronics engineered to integrate into your daily creative workflow and enterprise requirements.
        </p>
    </div>

    <!-- Core Pillars metrics panel -->
    <div class="row g-4 mb-5 text-center mt-2">
        <div class="col-md-3 col-6">
            <h1 class="display-4 fw-bold text-primary mb-1">12M+</h1>
            <span class="text-secondary small fw-medium">Global Devices Shipped</span>
        </div>
        <div class="col-md-3 col-6">
            <h1 class="display-4 fw-bold text-primary mb-1">99.4%</h1>
            <span class="text-secondary small fw-medium">Satisfaction Rate</span>
        </div>
        <div class="col-md-3 col-6">
            <h1 class="display-4 fw-bold text-primary mb-1">38+</h1>
            <span class="text-secondary small fw-medium">Creative Design Awards</span>
        </div>
        <div class="col-md-3 col-6">
            <h1 class="display-4 fw-bold text-primary mb-1">100%</h1>
            <span class="text-secondary small fw-medium">Carbon Neutral Pledge</span>
        </div>
    </div>

    <!-- Content Split Blocks -->
    <div class="row g-5 align-items-center mb-5 py-3">
        <div class="col-lg-6">
            <h2 class="fw-bold mb-3 text-body">Uncompromising Quality Controls</h2>
            <p class="text-secondary mb-3">
                At TechStore, electronic products are subjected to rigorous structural and software performance limits before deployment. Our acoustic testing lab works alongside dynamic laser scanning equipment to gauge device tolerances.
            </p>
            <p class="text-secondary">
                Our operations guarantee high-fidelity thermal management and optimal processor speed yields across our mobile computers and gaming accessories families.
            </p>
        </div>
        <div class="col-lg-6">
            <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80" 
                 class="img-fluid rounded-4 shadow-sm" alt="Engineering Lab" />
        </div>
    </div>

    <!-- Team Directories -->
    <div>
        <h2 class="fw-bold text-center mb-1">Architects of our Future</h2>
        <p class="text-secondary text-center mb-5">Meet our high-performing leadership board</p>

        <div class="row g-4 text-center">
            <div class="col-md-4">
                <div class="card border-0 bg-body-tertiary rounded-4 p-4 h-100">
                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80" 
                         class="rounded-circle mx-auto mb-3" style="width: 120px; height: 120px; object-fit: cover;" alt="CEO" />
                    <h5 class="fw-bold mb-1">Dr. Evelyn Rhodes</h5>
                    <span class="text-primary small mb-3 d-block font-semibold">Chief Executive Officer</span>
                    <p class="text-secondary small mb-0">Former Hardware VP with over 20 years of electronic synthesis experience.</p>
                </div>
            </div>
            <div class="col-md-4">
                <div class="card border-0 bg-body-tertiary rounded-4 p-4 h-100">
                    <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80" 
                         class="rounded-circle mx-auto mb-3" style="width: 120px; height: 120px; object-fit: cover;" alt="Architect" />
                    <h5 class="fw-bold mb-1">Kaelen Vance</h5>
                    <span class="text-primary small mb-3 d-block font-semibold">Lead Architectural Engineer</span>
                    <p class="text-secondary small mb-0">Specializes in micro-architecture thermal efficiency designs.</p>
                </div>
            </div>
            <div class="col-md-4">
                <div class="card border-0 bg-body-tertiary rounded-4 p-4 h-100">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80" 
                         class="rounded-circle mx-auto mb-3" style="width: 120px; height: 120px; object-fit: cover;" alt="QA lead" />
                    <h5 class="fw-bold mb-1">Aria Thompson</h5>
                    <span class="text-primary small mb-3 d-block font-semibold">Head of Quality & Craft</span>
                    <p class="text-secondary small mb-0">Devoted to sustainable carbon-minimization procedures.</p>
                </div>
            </div>
        </div>
    </div>
</div>`
  },
  {
    fileName: 'Home/Contact.cshtml',
    language: 'cshtml',
    description: 'Contact Form handling module integrating Validation hooks, ASP-FOR structure binders, and physical address coordinates.',
    code: `@model ElectroMvc.Models.ContactFormModel
@{
    ViewData["Title"] = "Contact Customer Support";
}

<div class="container mt-4">
    <div class="text-center py-5">
        <span class="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 rounded-pill text-uppercase mb-3 d-inline-block">Get support</span>
        <h1 class="fw-bold">Let\'s Build Connection</h1>
        <p class="text-secondary max-width-xs mx-auto" style="max-width: 500px;">Our support and hardware engineering experts answer in under 12 hours.</p>
    </div>

    <div class="row g-5">
        <!-- Interactive Information Columns (Left) -->
        <div class="col-lg-5">
            <div class="card border-0 bg-body-tertiary rounded-4 p-4 mb-4">
                <h5 class="fw-bold mb-4">Connect Directly</h5>
                
                <div class="d-grid gap-4">
                    <div class="d-flex gap-3 align-items-start">
                        <div class="text-primary fs-4"><i class="bi bi-envelope-at"></i></div>
                        <div>
                            <h6 class="fw-bold mb-1">Email Inquiries</h6>
                            <p class="text-secondary small mb-0">support@techstore-electronics.com</p>
                            <p class="text-secondary small mb-0 font-medium">B2B sales: enterprise@techstore-electronics.com</p>
                        </div>
                    </div>

                    <div class="d-flex gap-3 align-items-start">
                        <div class="text-primary fs-4"><i class="bi bi-telephone-outbound"></i></div>
                        <div>
                            <h6 class="fw-bold mb-1">Call customer support</h6>
                            <p class="text-secondary small mb-0">+1 (800) TECH-HELP (+1 800-832-4357)</p>
                            <p class="text-secondary small mb-0">Mon - Fri, 8:00 AM - 6:00 PM EST</p>
                        </div>
                    </div>

                    <div class="d-flex gap-3 align-items-start">
                        <div class="text-primary fs-4"><i class="bi bi-geo-alt"></i></div>
                        <div>
                            <h6 class="fw-bold mb-1">Headquarters Laboratories</h6>
                            <p class="text-secondary small mb-0">400 Silicon Avenue, Suite 120</p>
                            <p class="text-secondary small mb-0">San Jose, CA 95110, USA</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Virtual map placeholder -->
            <div class="card border-0 rounded-4 overflow-hidden position-relative" style="height: 250px;">
                <div class="bg-body-secondary h-100 d-flex flex-column align-items-center justify-content-center text-center p-3">
                    <i class="bi bi-map fs-1 text-primary mb-2"></i>
                    <h5 class="fw-bold text-body">San Jose HQ Lab Location</h5>
                    <p class="text-secondary small mb-0">Dynamic maps services initialized on viewport display.</p>
                </div>
            </div>
        </div>

        <!-- Form Elements Binders (Right) -->
        <div class="col-lg-7">
            <div class="card border-0 p-4 p-md-5 rounded-4 bg-body-tertiary">
                <h4 class="fw-bold mb-4">Send a Secure Inquiry</h4>
                
                @using (Html.BeginForm("Contact", "Home", FormMethod.Post, new { id = "contactForm" }))
                {
                    @Html.AntiForgeryToken()
                    @Html.ValidationSummary(true, "", new { @class = "text-danger mb-3 small" })

                    <div class="row g-3">
                        <div class="col-md-6">
                            <label class="form-label small text-secondary" for="Name">Full Name</label>
                            @Html.TextBoxFor(m => m.Name, new { @class = "form-control rounded-pill py-2", placeholder = "your Name", required = "required" })
                            @Html.ValidationMessageFor(m => m.Name, "", new { @class = "text-danger small" })
                        </div>
                        <div class="col-md-6">
                            <label class="form-label small text-secondary" for="Email">Email Address</label>
                            @Html.TextBoxFor(m => m.Email, new { @class = "form-control rounded-pill py-2", type = "email", placeholder = "name@example.com", required = "required" })
                            @Html.ValidationMessageFor(m => m.Email, "", new { @class = "text-danger small" })
                        </div>
                        
                        <div class="col-12">
                            <label class="form-label small text-secondary" for="Subject">Subject</label>
                            @Html.TextBoxFor(m => m.Subject, new { @class = "form-control rounded-pill py-2", placeholder = "How can we assist you?", required = "required" })
                            @Html.ValidationMessageFor(m => m.Subject, "", new { @class = "text-danger small" })
                        </div>

                        <div class="col-12">
                            <label class="form-label small text-secondary" for="Message">Write Message</label>
                            @Html.TextAreaFor(m => m.Message, new { @class = "form-control rounded-4 py-2", rows = "5", placeholder = "Describe your issue, product inquiry, or technical requirement...", required = "required" })
                            @Html.ValidationMessageFor(m => m.Message, "", new { @class = "text-danger small" })
                        </div>

                        <div class="col-12 pt-2">
                            <button class="btn btn-primary rounded-pill btn-lg w-100 py-3" type="submit">
                                Send Inquiry <i class="bi bi-send ms-2"></i>
                            </button>
                        </div>
                    </div>
                }
            </div>
        </div>
    </div>
</div>`
  },
  {
    fileName: 'Account/Login.cshtml',
    language: 'cshtml',
    description: 'Login form panel featuring validation scripts, security inputs, and password memory anchors.',
    code: `@model ElectroMvc.Models.LoginViewModel
@{
    ViewData["Title"] = "Sign In";
}

<div class="container py-5 mt-4">
    <div class="row justify-content-center">
        <div class="col-lg-5 col-md-7">
            <div class="card border-0 bg-body-tertiary p-4 p-md-5 rounded-4 shadow-sm text-body">
                <div class="text-center mb-4">
                    <div class="d-inline-flex bg-primary-subtle text-primary p-3 rounded-circle mb-3">
                        <i class="bi bi-shield-lockfs-3"></i>
                    </div>
                    <h3 class="fw-bold mb-1">Welcome Back</h3>
                    <p class="text-secondary small">Access your tech dashboard, order logs, and custom setup specifications.</p>
                </div>

                @using (Html.BeginForm("Login", "Account", new { ReturnUrl = ViewBag.ReturnUrl }, FormMethod.Post))
                {
                    @Html.AntiForgeryToken()
                    @Html.ValidationSummary(true, "", new { @class = "text-danger mb-3 small" })

                    <div class="mb-3">
                        <label class="form-label small text-secondary" for="Email">Email address</label>
                        @Html.TextBoxFor(m => m.Email, new { @class = "form-control rounded-pill py-2 px-3", type = "email", placeholder = "name@example.com", required = "required" })
                        @Html.ValidationMessageFor(m => m.Email, "", new { @class = "text-danger small" })
                    </div>

                    <div class="mb-3">
                        <div class="d-flex justify-content-between mb-1">
                            <label class="form-label small text-secondary mb-0" for="Password">Password</label>
                            <a href="#" class="small text-decoration-none text-primary">Forgot?</a>
                        </div>
                        @Html.PasswordFor(m => m.Password, new { @class = "form-control rounded-pill py-2 px-3", placeholder = "Enter password", required = "required" })
                        @Html.ValidationMessageFor(m => m.Password, "", new { @class = "text-danger small" })
                    </div>

                    <div class="form-check mb-4">
                        @Html.CheckBoxFor(m => m.RememberMe, new { @class = "form-check-input" })
                        <label class="form-check-label small text-secondary" for="RememberMe">
                            Keep me authenticated on this workstation
                        </label>
                    </div>

                    <button class="btn btn-primary rounded-pill w-100 py-3 mb-3 fw-semibold" type="submit">
                        Access Account <i class="bi bi-arrow-right ms-1"></i>
                    </button>
                    
                    <div class="text-center">
                        <span class="small text-secondary">New to TechStore?</span>
                        <a href="@Url.Action("Register", "Account")" class="small text-primary text-decoration-none fw-semibold ms-1">Create Account</a>
                    </div>
                }
            </div>
        </div>
    </div>
</div>`
  },
  {
    fileName: 'Account/Register.cshtml',
    language: 'cshtml',
    description: 'Register form view enabling user details capture, input validations, security locks, and layout consistency.',
    code: `@model ElectroMvc.Models.RegisterViewModel
@{
    ViewData["Title"] = "Create Account";
}

<div class="container py-5 mt-4">
    <div class="row justify-content-center">
        <div class="col-lg-6 col-md-8">
            <div class="card border-0 bg-body-tertiary p-4 p-md-5 rounded-4 shadow-sm text-body">
                <div class="text-center mb-4">
                    <div class="d-inline-flex bg-primary-subtle text-primary p-3 rounded-circle mb-3">
                        <i class="bi bi-person-plus fs-3"></i>
                    </div>
                    <h3 class="fw-bold mb-1">Join the Tech Core</h3>
                    <p class="text-secondary small">Access members-only hardware prices and track custom orders.</p>
                </div>

                @using (Html.BeginForm("Register", "Account", FormMethod.Post))
                {
                    @Html.AntiForgeryToken()
                    @Html.ValidationSummary(true, "", new { @class = "text-danger mb-3 small" })

                    <div class="row g-3">
                        <div class="col-sm-6">
                            <label class="form-label small text-secondary" for="FirstName">FirstName</label>
                            @Html.TextBoxFor(m => m.FirstName, new { @class = "form-control rounded-pill py-2 px-3", placeholder = "John", required = "required" })
                        </div>
                        <div class="col-sm-6">
                            <label class="form-label small text-secondary" for="LastName">LastName</label>
                            @Html.TextBoxFor(m => m.LastName, new { @class = "form-control rounded-pill py-2 px-3", placeholder = "Doe", required = "required" })
                        </div>

                        <div class="col-12">
                            <label class="form-label small text-secondary" for="Email">Email Address</label>
                            @Html.TextBoxFor(m => m.Email, new { @class = "form-control rounded-pill py-2 px-3", type = "email", placeholder = "name@example.com", required = "required" })
                            @Html.ValidationMessageFor(m => m.Email, "", new { @class = "text-danger small" })
                        </div>

                        <div class="col-sm-6">
                            <label class="form-label small text-secondary" for="Password">Password</label>
                            @Html.PasswordFor(m => m.Password, new { @class = "form-control rounded-pill py-2 px-3", placeholder = "Create secure password", required = "required" })
                            @Html.ValidationMessageFor(m => m.Password, "", new { @class = "text-danger small" })
                        </div>
                        <div class="col-sm-6">
                            <label class="form-label small text-secondary" for="ConfirmPassword">Confirm Password</label>
                            @Html.PasswordFor(m => m.ConfirmPassword, new { @class = "form-control rounded-pill py-2 px-3", placeholder = "Repeat password", required = "required" })
                            @Html.ValidationMessageFor(m => m.ConfirmPassword, "", new { @class = "text-danger small" })
                        </div>

                        <div class="col-12 my-3">
                            <div class="form-check">
                                <input class="form-check-input" type="checkbox" id="termsBox" required />
                                <label class="form-check-label small text-secondary" for="termsBox">
                                    I hereby agree to the <a href="#" class="text-primary text-decoration-none">Terms of Intellectual Service</a> and <a href="#" class="text-primary text-decoration-none">Privacy Declarations</a>.
                                </label>
                            </div>
                        </div>

                        <div class="col-12 pt-2">
                            <button class="btn btn-primary rounded-pill w-100 py-3 fw-semibold" type="submit">
                                Complete Signup <i class="bi bi-person-check ms-1"></i>
                            </button>
                        </div>
                    </div>

                    <div class="text-center mt-4">
                        <span class="small text-secondary">Already have a TechStore account?</span>
                        <a href="@Url.Action("Login", "Account")" class="small text-primary text-decoration-none fw-semibold ms-1">Sign In</a>
                    </div>
                }
            </div>
        </div>
    </div>
</div>`
  }
];
