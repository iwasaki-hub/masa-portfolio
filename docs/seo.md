# SEO / Performance

- Current canonical: https://iwasaki-hub.github.io/masa-portfolio/
- GitHub Pages is the canonical host for now; Vercel remains an alternate host. Change canonical, og:url and sitemap together if the production host changes.
- npm run build invokes postbuild to render the React page into dist/index.html; the client hydrates the same markup.
- No external font requests or new runtime dependencies. Existing CSS, CSP and theme initialization are retained.
- The sitemap is available at the project path. GitHub Pages project-level robots.txt is not the host-root robots.txt; submit the sitemap directly in Search Console.
- Social image, Lighthouse field measurements and Search Console registration remain pending.
