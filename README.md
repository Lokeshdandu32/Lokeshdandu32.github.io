# Lokesh Dandu – Profile Website (React + Vite)

## Update your content
Edit **`src/profile.js`**. It's the only file you need to change.
- **Photo:** copy it to `public/photo.jpg`, then set `photo: 'photo.jpg'`
- **Résumé:** copy it to `public/resume.pdf`, then set `resume: 'resume.pdf'`
- **GitHub:** set `contact.github`
- **Certifications / Projects:** add items to the arrays (the sections show up automatically)
- **Education:** fill in `school` and `period`
- **Phone / WhatsApp:** set `contact.phone` (country code + number, digits only) and `contact.phoneDisplay`
- **Contact form:** get a free access key at https://web3forms.com and paste it into `contact.web3formsKey`.
  Without a key, the form opens the visitor's email app with their message filled in.
- **Freelance details:** edit `freelance.highlights`, `freelance.process` and `freelance.faq`
  (response time, turnaround, payment terms, FAQ)

## Run locally
    npm install
    npm run dev        # opens on http://localhost:5173

## Publish (free)
    npm run build      # creates the dist/ folder
- **Netlify:** drag the `dist/` folder onto https://app.netlify.com/drop
- **Vercel / GitHub Pages:** push this folder to a GitHub repo and import it (build: `npm run build`, output: `dist`)
