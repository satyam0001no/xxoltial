# Xoltial

A professional single-page website for selling the digital book "Trigger Her Mind: The Dark Side of Seduction" by Satyam. Features include third-party login (Google and phone OTP via Twilio), an AI chatbot powered by xAI, and secure digital product delivery.

## Setup
1. Clone the repository: `git clone https://github.com/yourusername/xoltial.git`
2. Install dependencies: `npm install`
3. Create a `.env` file in the `server/` directory with the following:
4. 4. Add your PDF file as `public/book.pdf`.
5. Replace `public/logo.png` and `public/book-cover.jpg` with your assets (keep under 1MB each to stay under 50MB total).
6. Run locally: `npm start`
7. Deploy to Render by connecting your GitHub repository.

## Deployment on Render
1. Create a new Web Service on Render.
2. Connect your GitHub repository.
3. Set the build command to `npm install` and start command to `npm start`.
4. Add environment variables in Render's dashboard from `.env`.
5. Deploy and verify the site.

## Notes
- Ensure the total size of assets (PDF, images) is under 50MB.
- Twilio requires a paid plan for high-volume SMS; trial accounts have limits.
- Google OAuth requires a Client ID from Google Cloud Console.
- xAI API key is assumed for the chatbot; replace with your integration if different.