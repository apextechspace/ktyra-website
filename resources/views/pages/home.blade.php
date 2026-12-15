<x-site-layout title="Software, AI and cybersecurity" description="KTYRA Technologies is a Nigerian technology company building web and mobile applications, automating workflows and teaching digital skills.">
<section class="hero">
  <div class="wrap stage">
    <div class="intro">
      <h1><span>Innovate.</span> <span>Build.</span> <span>Secure.</span></h1>
      <p>KTYRA Technologies builds software, automates everyday work with AI and protects your digital systems.</p>
      <div class="actions">
        <a class="pill primary" href="{{ route('contact') }}">Start a project</a>
        <a class="pill outline" href="{{ route('work') }}">Explore our work</a>
      </div>
    </div>
    <div class="exhibit">
      <div class="object">
        <img width="1560" height="1560" fetchpriority="high" alt="KTYRA’s geometric K in cobalt blue and silver glass" src="{{ asset('images/mark.webp') }}">
      </div>
      <div class="finishes" role="group" aria-label="Logo finish">
        <button aria-label="Cobalt blue" title="Cobalt blue" aria-pressed="true" data-src="{{ asset('images/mark.webp') }}"></button>
        <button aria-label="Titanium" title="Titanium" aria-pressed="false" data-src="{{ asset('images/titanium.webp') }}"></button>
        <button aria-label="Graphite" title="Graphite" aria-pressed="false" data-src="{{ asset('images/graphite.webp') }}"></button>
      </div>
    </div>
  </div>
</section>
<nav class="specialties" aria-label="Our expertise">
  <div class="wrap"><a href="{{ route('services') }}#software"><svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m10 10-6 6 6 6m12-12 6 6-6 6M19 5l-6 22"/></svg>Software engineering</a>
    <a href="{{ route('services') }}#ai"><svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4c1.8 9 3 10.2 12 12-9 1.8-10.2 3-12 12C12.2 19 11 17.8 2 16 11 14.2 12.2 13 14 4Zm11-2v8m-4-4h8"/></svg>AI & automation</a>
    <a href="{{ route('services') }}#security"><svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 3 11 4v8q0 9-11 14Q5 24 5 15V7Z"/><path d="m11 16 3 3 7-7"/></svg>Cybersecurity</a>
    <a href="{{ route('academy') }}"><svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12 16 5l14 7-14 7ZM7 15v8q9 6 18 0v-8M29 13v9"/></svg>KTYRA Academy</a></div>
</nav>
<section class="wrap section">
  <div class="heading"><div><p class="label">In development</p><h2>Inside KTYRA<span>.</span></h2></div><a class="textlink" href="{{ route('work') }}">Explore the products</a></div>
  <div class="pair">
    <a class="project" href="{{ route('work') }}#market"><div class="cover market" aria-hidden="true">
    <div class="store"><b>Market<span>.</span></b><small>THE DAILY EDIT</small>
      <div><img loading="lazy" src="{{ asset('images/market-0.webp') }}" alt=""><img loading="lazy" src="{{ asset('images/market-1.webp') }}" alt=""><img loading="lazy" src="{{ asset('images/market-2.webp') }}" alt=""><img loading="lazy" src="{{ asset('images/market-3.webp') }}" alt=""></div>
    </div>
  </div>
      <h3>KTYRA Market</h3><p>A storefront you can share and a marketplace where people can find you.</p>
    </a>
    <a class="project" href="{{ route('work') }}#send"><div class="cover send" aria-hidden="true">
    <svg viewBox="0 0 500 360" fill="none">
      <defs>
        <linearGradient id="ice" x2=".65" y2=".95"><stop stop-color="#fff"/><stop offset="1" stop-color="#b4d5ff"/></linearGradient>
        <linearGradient id="fold" x2=".8" y2=".5"><stop stop-color="#1e58f5"/><stop offset="1" stop-color="#95c4ff"/></linearGradient>
      </defs>
      <path d="m50 147 392-96-184 186z" fill="url(#ice)"/>
      <path d="m164 194 278-143-239 247z" fill="url(#fold)"/>
      <path d="m201 229 2 69 88-56z" fill="#0b309d"/>
      <path d="m201 229 241-178-117 249z" fill="url(#ice)"/>
      <path d="m50 147 392-96-117 249" stroke="white" stroke-width="2"/>
    </svg>
  </div>
      <h3>KTYRA Send</h3><p>An email builder for teams that design and review campaigns together.</p>
    </a>
  </div>
</section>
<section class="wash">
  <div class="wrap section split">
    <div class="sculpture"><img loading="lazy" width="1150" height="1150" src="{{ asset('images/loop.webp') }}" alt=""></div>
    <div><p class="label">Our approach</p><h2>How we work<span>.</span></h2>
      <details open><summary>Understand the problem</summary><p>We walk through a real task with the people who do it. Together we pick the first improvement worth building.</p></details>
<details ><summary>Build a working version</summary><p>You try a working version on your own devices before we expand the scope. Your feedback shapes the next release.</p></details>
<details ><summary>Protect and hand over</summary><p>We review access, test important workflows and walk your team through how to run and maintain the system.</p></details>
      <a href="{{ route('services') }}" class="textlink">See our services</a>
    </div>
  </div>
</section>
</x-site-layout>
