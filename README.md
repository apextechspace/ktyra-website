# KTYRA Technologies — Official Website

**INNOVATE • BUILD • SECURE**

Private source repository for the KTYRA Technologies company website.

## Stack

Laravel 12 · Blade · PHP · Vite · CSS · vanilla JavaScript.

## Local setup

Requires PHP 8.2+, Composer 2, Node.js 20+ and the PHP extensions required by Laravel.

```bash
composer install
cp .env.example .env
php artisan key:generate
# SQLite on local development:
touch database/database.sqlite
php artisan migrate
npm install
npm run build
php artisan serve
```

Open http://127.0.0.1:8000. To develop compiled frontend assets, use `npm run dev` alongside the application.

## Company website

All ten pages in `resources/views/pages` use `resources/views/components/site-layout.blade.php`. Each route also builds to a static directory with `npm run build:preview` for Vercel. The static exporter supports the Blade patterns used here. Extend it when introducing new directives, and check both builds.

The geometric K has three rendered finishes. The cobalt image loads first. Inter is served locally with its license in `public/brand`. The Market and Send visuals illustrate products under development.

## Contact and release

- Override the default public company number using `KTYRA_PHONE` in the hosting environment with the verified public phone number, using international digits without a leading zero. Set the variable to an empty string to omit the public call link. Keep personal lines out of source control. Changing the number requires a fresh static build or refreshed Laravel configuration.
- Set `KTYRA_SITE_URL` to the official HTTPS origin on static builds so the link preview image uses an absolute URL. For Laravel, configure `APP_URL` and the production host.
- Run `npm run build:preview && node scripts/check-preview.mjs` with the same environment for both commands. Check phone and desktop navigation, call routing on a real device, brief export and the social preview before release.
- The brief generator runs in the browser. It has no inbox, persistence or automated delivery. Enable a WhatsApp link only after the dedicated business number is active.
- For launch, verify the domain and HTTPS, confirm receipt at the public contact address, approve content and merge the reviewed version. Announce services first. Keep the product pilot and prototype labelled until onboarding is available.

Never commit `.env`, credentials or customer data.

## Divisions

Technology and Security & AI have separate service pages. Academy covers training. Studio shows the modest fashion concept, Send is an email prototype and Market is in pilot development. The homepage links to each from the six tabs inside #brands.

To preview on a shared host, run the build and checks above, then run `node scripts/stage-preview.mjs /your-preview-name/`. Upload the contents of stage into the matching directory. This copy requests no indexing. Use dist for the root deployment after approval. No WordPress runtime is required for either build.
