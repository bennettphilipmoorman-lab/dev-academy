# Dev Academy
Static course site with local progress, workbook and external AI prompts. No dependencies.

## Preview
From the project folder run `python -m http.server 8000 --directory public` and visit http://localhost:8000. The API route is only available on a compatible host.

## Deploy
Create a GitHub repository, upload the contents of this folder (not the ZIP itself), then import the repository into Vercel. Select Other if asked for a framework, leave build command empty, and use public as output directory. Deploy. Check lessons and progress on the resulting URL.

## AI
The /api/tutor endpoint is a disabled placeholder, not a live AI. Before enabling a public AI service, implement server-side credentials, authentication, persistent per-user and global quotas, moderation, privacy protections and age-appropriate safeguards. Do not expose API keys in public files. Use the external prompt option meanwhile. No student accounts or uploads are implemented. Local progress is per browser. The curriculum is copied from the supplied workbook; its external references have not been reverified.
