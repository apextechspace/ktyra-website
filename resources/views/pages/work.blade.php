<x-site-layout title="Our work" description="Explore two products in development at KTYRA, a marketplace for vendors and an email campaign builder.">
<div class="wash"><div class="wrap lead"><p class="label">Our work</p><h1>Built at KTYRA<em>.</em></h1><p>Two products in development. Each starts with a problem we’ve seen small businesses face.</p></div></div>
<div class="wrap studies">
  <section id="market" class="split section"><div class="cover market" aria-hidden="true">
    <div class="store"><b>Market<span>.</span></b><small>THE DAILY EDIT</small>
      <div><img loading="lazy" src="{{ asset('images/market-0.webp') }}" alt=""><img loading="lazy" src="{{ asset('images/market-1.webp') }}" alt=""><img loading="lazy" src="{{ asset('images/market-2.webp') }}" alt=""><img loading="lazy" src="{{ asset('images/market-3.webp') }}" alt=""></div>
    </div>
  </div>
    <div><p class="label">Commerce · Pilot in development</p><h2>KTYRA Market</h2><p>A seller wants a shop link for existing customers and a way for new buyers to discover their products.</p><p>Market lets vendors choose a dedicated storefront, shared marketplace listings or both. The first pilot focuses on pickup orders, with each seller managing their own orders.</p>
    <a class="textlink" href="{{ route('insights') }}#orders">Read the design decision</a></div>
  </section>
  <section id="send" class="split section"><div class="cover send" aria-hidden="true">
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
    <div><p class="label">Email · Prototype</p><h2>KTYRA Send</h2><p>Marketing teams often have one person writing copy and another managing the email template. Both need to see how the message looks on a phone.</p><p>The builder focuses on composing a draft, importing existing HTML and previewing it before review. Public sending is still in development.</p>
    <a class="textlink" href="{{ route('insights') }}#drafts">Read the design decision</a></div>
  </section>
</div>
</x-site-layout>
