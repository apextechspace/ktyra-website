<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#050914">
  <title>{{ $title ?? 'Home' }} — KTYRA Technologies</title>
  <meta name="description" content="{{ $description ?? 'Software, security and practical technology training in Nigeria.' }}">
  <meta property="og:title" content="{{ $title ?? 'Home' }} — KTYRA Technologies">
  <meta property="og:description" content="{{ $description ?? 'Software, security and practical technology training in Nigeria.' }}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="{{ asset('images/ktyra-launch.jpg') }}">
  <link rel="icon" href="{{ asset('favicon.svg') }}" type="image/svg+xml">
  <link rel="preload" href="{{ asset('brand/inter.woff2') }}" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="{{ asset('css/ktyra.css') }}">
  <script src="{{ asset('js/ktyra.js') }}" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header>
  <div class="wrap top">
    <a class="brand" href="{{ route('home') }}" aria-label="KTYRA home"><img src="{{ asset('brand/ktyra-mark-light.svg') }}" width="41" height="36" alt=""><span>KTYRA<small>Technologies</small></span></a>
    <nav id="menu" aria-label="Main">
      <a href="{{ route('services') }}" @if(request()->routeIs('services'))aria-current="page"@endif>Services</a>
      <a href="{{ route('work') }}" @if(request()->routeIs('work'))aria-current="page"@endif>Work</a>
      <a href="{{ route('solutions') }}" @if(request()->routeIs('solutions'))aria-current="page"@endif>Solutions</a>
      <a href="{{ route('home') }}#brands">Divisions</a>
      <a href="{{ route('academy') }}" @if(request()->routeIs('academy'))aria-current="page"@endif>Academy</a>
      <a href="{{ route('about') }}" @if(request()->routeIs('about'))aria-current="page"@endif>About</a>
    </nav>
    <a class="pill dark" href="{{ route('contact') }}">Let’s talk <span aria-hidden="true"><svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M4 4h12v12" stroke="currentColor" fill="none" stroke-width="1.8"/></svg></span></a>
    <button class="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="menu"><span></span><span></span></button>
  </div>
</header>
<main id="main">{{ $slot }}</main>
<footer>
  <div class="wrap">
    <div class="footgrid">
      <div><h2>Let’s build<br>something.</h2><a href="{{ route('contact') }}" class="pill white">Start a project</a></div>
      <div><h3>Explore</h3><a href="{{ route('services') }}" @if(request()->routeIs('services'))aria-current="page"@endif>Services</a><a href="{{ route('work') }}" @if(request()->routeIs('work'))aria-current="page"@endif>Our work</a><a href="{{ route('solutions') }}" @if(request()->routeIs('solutions'))aria-current="page"@endif>Solutions</a><a href="{{ route('academy') }}" @if(request()->routeIs('academy'))aria-current="page"@endif>Academy</a></div>
      <div><h3>Company</h3><a href="{{ route('home') }}#brands">Our divisions</a><a href="{{ route('about') }}" @if(request()->routeIs('about'))aria-current="page"@endif>About KTYRA</a><a href="{{ route('insights') }}" @if(request()->routeIs('insights'))aria-current="page"@endif>Field notes</a><a href="{{ route('contact') }}" @if(request()->routeIs('contact'))aria-current="page"@endif>Contact</a></div>
    </div>
    <a class="mail" href="mailto:hello@ktyra.com">hello@ktyra.com <svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M4 4h12v12" stroke="currentColor" fill="none" stroke-width="1.8"/></svg></a><div class="signature" aria-hidden="true">KTYRA</div>
    <div class="credits"><span>© {{ date('Y') }} KTYRA Technologies Ltd</span><span>Nigeria &nbsp; <time id="clock"></time> WAT</span></div>
  </div>
</footer>
</body>
</html>
