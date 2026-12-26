<x-site-layout title="Contact" description="Call KTYRA or prepare a brief for a software, security or training project.">
<section class="wrap section split contact">
  <div>
    <p class="label">Contact KTYRA</p>
    <h1>Let’s talk<em>.</em></h1>
    <p>Tell us what you’re working on, who it’s for and where you need help.</p>
    <a class="textlink" href="mailto:hello@ktyra.com">hello@ktyra.com</a>
    @if(config('ktyra.phone'))
    <a class="pill primary" href="tel:+{{ config('ktyra.phone') }}">Call +{{ config('ktyra.phone') }}</a>
    @endif
  </div>
  <form id="brief">
    <h2>Prepare a project brief</h2>
    <p>Create a draft here, then choose whether to email it to us.</p>
    <label for="topic">What do you need?</label>
    <select id="topic"><option value="software">Website, app or custom software</option><option value="ai">AI and automation</option><option value="security">Cybersecurity</option><option value="training">Training or workshop</option><option value="other">Something else</option></select>
    <label for="goal">What should change?</label>
    <textarea id="goal" rows="4" maxlength="1500" placeholder="We need a better way to track orders across two shops." required></textarea>
    <label for="date">Ideal timing (optional)</label>
    <input type="text" id="date" placeholder="For example, within three months" maxlength="120">
    <button class="pill dark" type="submit">Create brief</button>
    <div id="result" hidden><label for="draft">Your project brief</label><textarea readonly rows="8" id="draft"></textarea><button type="button" class="textlink" id="copy">Copy brief</button><a id="emailBrief" class="textlink">Open email app</a> <a id="save" class="textlink" download="KTYRA-project.txt">Download</a><p role="status"></p></div>
  </form>
</section>
</x-site-layout>
