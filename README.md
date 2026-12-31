# A New Year's Letter
A mobile-friendly greeting for 2027, built with ordinary HTML, CSS and JavaScript.
No libraries, accounts, tracking, audio, or external assets are needed to run it.

## Files
- index.html: the page layout
- style.css: midnight-and-gold design and envelope animation
- script.js: editable greeting, creator mode, envelope reveal and fireworks
- README.md: this guide

## 1. Preview on your device
Extract the ZIP into one folder. Open index.html in a web browser. Keep all three
source files together. On Android, the separate new-year-preview.html download
may be easier to open, since it contains all the code in one file.

## 2. Personalize the default greeting (optional)
Open script.js with a text editor. At the top, edit the recipient, sender, year
and message values inside the greeting object. Use \n for a new line.
Keep the quote marks around each text value and the commas after the first three
values. If your message contains a double quote, write it as \".

You can skip editing the source entirely: after publishing, use creator mode
to write a different message for each person.

## 3. Publish free with GitHub Pages
1. Sign in to your GitHub account.
2. Create a new PUBLIC repository named new-year-greeting. Add a README if you
   want the main branch initialized. Your username and repository will be public.
3. In the repository, choose Add file > Upload files. Upload index.html,
   style.css and script.js directly into the repository root (not into a folder).
   Commit changes to the main branch.
4. Open the repository's Settings > Pages.
5. Under Build and deployment, choose Deploy from a branch, main, / (root), Save.
6. Wait for GitHub to publish the site (it can take up to about 10 minutes).
   In Settings > Pages look for Visit site and open the actual URL.
   It usually looks like https://YOUR-USERNAME.github.io/new-year-greeting/
   Replace YOUR-USERNAME with the account username. Do not use the example literally.
7. Check that the envelope opens and the message appears on your phone.

Official docs: https://docs.github.com/en/pages/quickstart

## 4. Create individual greetings without coding
1. Open your published website, adding ?edit=1 to the end of the URL:
   https://YOUR-USERNAME.github.io/new-year-greeting/?edit=1
2. Fill in the recipient's first name or nickname, your name, year and message.
3. Tap Create greeting link. Tap Preview greeting and check the result.
4. Copy the personalized link. It contains the message after the # symbol;
   do not remove that part. The recipient sees the greeting, not the editor.
5. Repeat for each recipient. The same hosted website supports many greetings.

Important: a link is not password-protected. Anyone who has it can read and
forward the message. Default messages in a public repository are visible to
anyone. Avoid full names, private contact details, addresses, and sensitive
information. The message is stored in the personalized URL rather than a database.
Long messages produce long links and may be harder to encode or scan as QR codes;
if a QR tool rejects the link, shorten the greeting and create a new link.

## 5. Make a real QR code
Once the personalized web link is live:
1. Open the full personalized URL in Chrome on Android or a desktop browser.
2. If your browser offers a QR code option in its Share menu, use it to make a
   QR code and save the image. If not, use a trusted static URL-to-QR generator
   (some online services can see the URL you supply).
3. Verify the QR encodes the full personalized URL, including everything after #.
4. Send the QR image to the recipient. They can scan it with a camera or supported
   photo/gallery QR scanner, such as Google Lens, and open the link.
5. Test it on a second phone or by scanning the saved QR in your photo gallery.

Do not make the QR from a local file:// URL, an example URL or your creator URL.
A QR image is not a website host. It only directs people to the published link.
Optional: send the actual link alongside the QR for people who cannot scan it.

## Troubleshooting
- Site shows 404: confirm Pages is published and index.html is in main at the root.
- No design or envelope interaction: confirm style.css and script.js were uploaded
  alongside index.html and that the filenames match exactly.
- Local preview says the link cannot be shared: publish first; a local file link
  cannot be opened on someone else's phone.
- No fireworks: the site respects your device's reduced-motion preference.
