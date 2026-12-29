<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>STORM LAGOS | Streetwear &amp; Fashion Store</title>
<meta name="description" content="STORM LAGOS is a streetwear and fashion store in Lagos, Nigeria. Hoodies, caps, sneakers and tees from ₦25,000. Never stop dripping.">
<meta name="theme-color" content="#F5F3F0">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Syne:wght@700;800&display=swap" rel="stylesheet">
<script>document.documentElement.classList.add("js");</script>

<link rel="stylesheet" href="assets/css/style.css">
</head>

<body>
<?php require __DIR__ . "/config.php"; ?>
<script>window.STORM_CONFIG = <?= json_encode($stormConfig, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) ?>;</script>
<a class="skip" href="#shop">Skip to the shop</a>
<div class="cursor" id="cursor" aria-hidden="true"><i></i></div>

<!-- ============ NAV ============ -->
<header class="nav">
  <a class="brand" href="#top" aria-label="STORM LAGOS, back to top"><span class="short">SL</span><span class="full">STORM LAGOS</span></a>
  <nav aria-label="Main">
    <ul>
      <li><a href="#top">Home</a></li>
      <li><a href="#shop">Shop</a></li>
      <li><a href="#about">About</a></li>
      <li><button class="cart-btn" id="cartBtn" type="button" aria-haspopup="dialog" aria-controls="drawer">Cart <span class="count" id="navCount" aria-label="items in cart">0</span></button></li>
    </ul>
  </nav>
</header>

<main id="top">

<!-- ============ HERO ============ -->
<section class="hero" id="hero" data-float-scope aria-label="Welcome">
  <div class="hero-stage">
    <div class="hero-copy">
      <div class="hero-cap"><span>Streetwear &amp; Fashion Store</span><span>Lagos, Nigeria</span></div>
      <p class="tagline"><span class="l1">Never</span><span class="bar">Stop</span><span class="l3">Dripping</span></p>
      <p class="hero-desc">Hoodies, caps, sneakers and tees. The first drop is eight pieces, from ₦25,000 to ₦85,000.</p>
      <a class="btn" href="#shop">Shop the drop</a>
    </div>

    <div class="hero-art">
      <div class="hero-red"></div>
      <a class="float f-a" href="#shop" data-depth="26" aria-label="Storm Shell Hoodie, ₦65,000">
        <span class="fmedia" data-label="Hoodie"><img data-photo="1556821840-3a63f95609a7" alt="" width="900" height="1125"></span>
        <span class="fcap"><b>Storm Shell Hoodie</b><span>₦65,000</span></span>
      </a>
      <a class="float f-b" href="#shop" data-depth="-34" aria-label="Voltage Runner sneakers, ₦85,000">
        <span class="fmedia" data-label="Kicks"><img data-photo="1542291026-7eec264c27ff" alt="" width="900" height="900"></span>
        <span class="fcap"><b>Voltage Runner</b><span>₦85k</span></span>
      </a>
      <a class="float f-c" href="#shop" data-depth="44" aria-label="Never Stop Cap, ₦25,000">
        <span class="fmedia" data-label="Cap"><img data-photo="1588850561407-ed78c282e89b" alt="" width="900" height="900"></span>
        <span class="fcap"><b>Never Stop Cap</b><span>₦25k</span></span>
      </a>
    </div>

    <h1 class="hero-word" data-fit aria-label="STORM LAGOS" id="heroWord"><span class="fit-inner" aria-hidden="true"><span class="ch" style="--i:0">S</span><span class="ch" style="--i:1">T</span><span class="ch" style="--i:2">O</span><span class="ch" style="--i:3">R</span><span class="ch" style="--i:4">M</span></span></h1>
  </div>
</section>

<!-- ============ MARQUEE: NEW DROP ============ -->
<div class="marquee m-red" data-dir="1" data-speed="90" aria-hidden="true">
  <div class="m-track">
    <div class="m-set">
      <span class="m-item">New drop<i class="dot"></i></span>
      <span class="m-item">New drop<i class="dot"></i></span>
      <span class="m-item">New drop<i class="dot"></i></span>
      <span class="m-item">New drop<i class="dot"></i></span>
    </div>
  </div>
</div>

<!-- ============ SHOP ============ -->
<section class="shop" id="shop" aria-labelledby="shopTitle">
  <div class="shop-head" data-float-scope>
    <h2 class="shop-title outline" id="shopTitle" data-fit><span class="fit-inner">The Drop</span></h2>
    <p class="shop-note">8 pieces. ₦25,000 to ₦85,000. Tap add and we'll finish the order with you on WhatsApp.</p>
    <span class="sf-block" aria-hidden="true"></span>
    <span class="float sf-1" data-depth="30" aria-hidden="true"><span class="fmedia" data-label="Look"><img data-photo="1509631179647-0177331693ae" alt="" width="900" height="1125"></span></span>
    <span class="float sf-2" data-depth="-24" aria-hidden="true"><span class="fmedia" data-label="Fit"><img data-photo="1523398002811-999ca8dec234" alt="" width="900" height="900"></span></span>
  </div>

  <div class="filters" role="group" aria-label="Filter products">
    <div class="chips">
      <button class="chip-f" type="button" data-f="all" aria-pressed="true">All</button>
      <button class="chip-f" type="button" data-f="hoodie" aria-pressed="false">Hoodies</button>
      <button class="chip-f" type="button" data-f="cap" aria-pressed="false">Caps</button>
      <button class="chip-f" type="button" data-f="sneaker" aria-pressed="false">Sneakers</button>
      <button class="chip-f" type="button" data-f="tee" aria-pressed="false">Tees</button>
    </div>
    <p class="shown" id="shown" aria-live="polite">Showing 8 of 8</p>
  </div>

  <div class="grid" id="grid"></div>
</section>

<!-- ============ MARQUEE: CATEGORIES WITH THUMBS ============ -->
<div class="marquee m-line" data-dir="-1" data-speed="70" aria-hidden="true">
  <div class="m-track">
    <div class="m-set">
      <span class="m-item">Hoodies<span class="th"><img data-photo="1578768079052-aa76e52ff62e" alt=""></span></span>
      <span class="m-item">Caps<span class="th"><img data-photo="1575428652377-a2d80e2277fc" alt=""></span></span>
      <span class="m-item">Sneakers<span class="th"><img data-photo="1549298916-b41d501d3772" alt=""></span></span>
      <span class="m-item">Tees<span class="th"><img data-photo="1521572163474-6864f9cf17ab" alt=""></span></span>
    </div>
  </div>
</div>

<!-- ============ ABOUT ============ -->
<section class="about" id="about" aria-labelledby="aboutTitle">
  <div class="about-stage" data-float-scope>
    <span class="af-block" aria-hidden="true"></span>
    <span class="float af-2" data-depth="32" aria-hidden="true"><span class="fmedia" data-label="Storm"><img data-photo="1529139574466-a303027c1d8b" alt="" width="900" height="1125"></span></span>
    <span class="float af-1" data-depth="-28" aria-hidden="true"><span class="fmedia" data-label="Lagos"><img data-photo="1520975954732-35dd22299614" alt="" width="900" height="1125"></span></span>
    <h2 class="about-title" id="aboutTitle">
      <span class="row" data-scroll-x="-0.16">We equip</span>
      <span class="row filled" data-scroll-x="0.16">the streets</span>
    </h2>
  </div>

  <div class="about-body">
    <div class="about-copy">
      <p>STORM LAGOS is streetwear for the way this city moves: fast, loud and late. Heavyweight hoodies, caps that sit right, sneakers that keep up and tees that hold their shape.</p>
      <p>Everything we drop is made to be worn hard. Pick a piece, send your order on WhatsApp, and we'll confirm size and delivery with you.</p>
      <a class="btn" href="#shop">Shop the drop</a>
    </div>
    <ul class="stack" aria-label="Shop by category">
      <li><a href="#shop" data-filter-link="hoodie">Hoodies<small>Heavy, boxy, warm</small></a></li>
      <li><a href="#shop" data-filter-link="cap">Caps<small>Structured crowns</small></a></li>
      <li><a href="#shop" data-filter-link="sneaker">Sneakers<small>Built to keep moving</small></a></li>
      <li><a href="#shop" data-filter-link="tee">Tees<small>Oversized fits</small></a></li>
    </ul>
  </div>
</section>

</main>

<!-- ============ FOOTER ============ -->
<footer class="footer on-red">
  <div class="f-top">
    <p class="big">Never stop dripping</p>
    <div class="f-links">
      <a href="https://instagram.com/" target="_blank" rel="noopener">Instagram</a>
      <a href="https://tiktok.com/" target="_blank" rel="noopener">TikTok</a>
      <a href="https://wa.me/2348000000000" data-wa target="_blank" rel="noopener">WhatsApp</a>
      <a href="mailto:hello@stormlagos.example">Email</a>
      <a href="#top">Back to top</a>
    </div>
  </div>
  <div class="f-word" data-fit aria-label="STORM LAGOS" id="footWord"><span class="fit-inner" aria-hidden="true"><span class="ch">S</span><span class="ch">T</span><span class="ch">O</span><span class="ch">R</span><span class="ch">M</span><span class="sp"></span><span class="ch">L</span><span class="ch">A</span><span class="ch">G</span><span class="ch">O</span><span class="ch">S</span></span></div>
  <div class="f-bottom"><span>&copy; <span id="year">2026</span> STORM LAGOS</span><span>Lagos, Nigeria</span></div>
</footer>

<!-- ============ CART DRAWER ============ -->
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drawerTitle" inert>
  <div class="d-head">
    <h2 id="drawerTitle">Cart <span id="drawerCount">(0)</span></h2>
    <button class="d-close" id="closeCart" type="button">Close</button>
  </div>
  <ul class="lines" id="lines"></ul>
  <div class="empty" id="empty">
    <h3>Your cart is empty</h3>
    <p>Add a piece from the drop and it will show up here.</p>
    <a class="btn" href="#shop" id="emptyShop">Shop the drop</a>
  </div>
  <div class="d-foot">
    <div class="total"><span>Total</span><strong id="total">₦0</strong></div>
    <a class="checkout" id="checkout" href="#" target="_blank" rel="noopener" aria-disabled="true">Send order on WhatsApp</a>
    <p class="fine">Your order opens in WhatsApp. We confirm size, delivery and payment with you there.</p>
  </div>
</aside>

<noscript><p style="position:fixed;bottom:0;left:0;right:0;background:#0A0A0A;color:#fff;padding:12px;text-align:center;z-index:500">Turn on JavaScript to browse and shop STORM LAGOS.</p></noscript>

<script src="assets/js/script.js" defer></script>
</body>
</html>
