# Senthil website
Run: install Node 18+, open the folder in VS Code, `npm start`, visit http://localhost:8888. The form only submits on Netlify.
Edit: business details in src/config.mjs, text in src/content.mjs, layout in src/build.mjs.
Deploy: push to GitHub, then Netlify > Add new project > Import (settings come from netlify.toml).
Form: in Netlify enable Forms (form detection), redeploy, add an email notification, send a test enquiry.
Domain: Netlify > Domain management > Add domain, then set the DNS records it shows. HTTPS is automatic. Redeploy afterwards.
Environment variables: none required. Netlify's URL sets canonical links; SITE_URL overrides it. No secrets are used.
After launch: submit /sitemap.xml in Google Search Console.
