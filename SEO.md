# Getting found on Google

## What's realistic

The site **won't** rank for one-word searches like "freelancer" or "backend developer": those are owned by
Upwork, Fiverr, LinkedIn, job boards and agencies. It **can** rank for specific searches, which are the ones
people type when they're ready to hire:

- your name: *Sneha Dwivedi*, *Sneha Dwivedi developer*
- role + place: *freelance backend developer Noida*, *backend developer India FastAPI*
- niche skills: *RAG developer*, *Qdrant hybrid search developer*, *MCP server developer*

Expect your name to appear within days of verifying in Search Console; skill and location searches take weeks
to months and depend mostly on links and content (below).

## Already done on the site (2026-11-29)

- Titles and descriptions per page aimed at those searches (`src/content/seo.ts`)
- "Open to freelance" on home, About, Contact and the social card
- Every page's text is prerendered into its HTML (crawlers don't need JavaScript)
- Structured data: Person, ProfessionalService, WebSite and each project as SoftwareSourceCode
- `sitemap.xml`, `robots.txt`, canonical URLs on `www.snsmile.in`, `snsmile.in` → `www` redirect
- Lighthouse SEO 100

## Your steps, in order of impact

### 1. Google Search Console (15 minutes, most important)

1. Go to https://search.google.com/search-console → **Add property** → choose **Domain** → enter `snsmile.in`.
2. Google shows a **TXT record** like `google-site-verification=abc123…`. Copy it.
3. GoDaddy → My Products → snsmile.in → DNS → **Add New Record**:
   Type `TXT`, Name `@`, Value = the text Google gave you, TTL default → Save.
   (Add it as a new record; don't edit the `_dmarc` TXT record.)
4. Back in Search Console, click **Verify** (if it fails, wait 10 minutes and retry).
5. **Sitemaps** → enter `https://www.snsmile.in/sitemap.xml` → Submit.
6. **URL inspection** → paste `https://www.snsmile.in/` → **Request indexing**. Repeat for `/contact` and `/projects/medisuperbot`.

### 2. Bing Webmaster Tools (5 minutes; also feeds DuckDuckGo and ChatGPT search)

https://www.bing.com/webmasters → sign in → **Import from Google Search Console** (one click once step 1 is done).

### 3. Link to the site from everywhere you already have a profile

Each link tells Google the site is real and that it's you.

- **LinkedIn**: Edit intro → *Website* → `https://www.snsmile.in`. Add "Open to freelance" in your headline or the *Providing services* section.
- **GitHub**: profile → Edit profile → *Website* → `https://www.snsmile.in`. Also set it as the website of the `portfolio` repo.
- **Project repos**: on `medisuperbot_backend`, `medisuperbot_frontend`, `Mern-ChatWeb`, set *Website* to the matching project page, e.g. `https://www.snsmile.in/projects/medisuperbot`.
- **Resume PDF**: add `www.snsmile.in` next to your email.
- Freelance profiles you create (Upwork, Contra, Toptal, etc.): link the site in each.

### 4. Write (the biggest long-term lever)

Search engines rank pages that answer questions. Short, specific posts about work you've actually done, e.g.
*"Dense vs BM25 vs hybrid search: what I measured"*, *"Building a RAG chatbot over PDFs with FastAPI, Pinecone and Groq"*,
*"Writing an MCP server in Python"*. Post on LinkedIn or dev.to with a link back, or ask Claude to add a blog section here.

### 5. Check progress

Search Console → **Performance** shows which searches show the site and where it ranks. Look after 2–4 weeks.
