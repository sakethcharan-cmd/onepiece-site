const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');

const MANGA_URL = 'https://w48.onepiece-manga-online.net/manga/one-piece-chapter-1164/';

async function getLatestChapter() {
  try {
    const { data } = await axios.get(MANGA_URL);
    const $ = cheerio.load(data);

    // Select the first chapter link (usually latest)
    const latestLink = $('.listing a').first().attr('href');

    if (!latestLink) {
      console.log('Could not find latest chapter link!');
      return;
    }

    console.log('Latest chapter link:', latestLink);

    // Generate latest.html with redirect
    const redirectHTML = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta http-equiv="refresh" content="0; URL='${latestLink}'" />
        <title>Redirecting to latest chapter...</title>
      </head>
      <body>
        <p>Redirecting to the latest chapter... <a href="${latestLink}">Click here if not redirected</a></p>
      </body>
      </html>
    `;

    fs.writeFileSync('latest.html', redirectHTML);
    console.log('latest.html updated successfully!');
    
    // Update the index.html file to point directly to the latest chapter
    updateIndexHtml(latestLink);

  } catch (err) {
    console.error('Error fetching latest chapter:', err);
  }
}

function updateIndexHtml(latestLink) {
  try {
    // Read the index.html file
    const indexPath = 'index.html';
    let indexContent = fs.readFileSync(indexPath, 'utf8');
    
    // Update the href attribute of the "Click here to read the latest chapter" link
    const updatedContent = indexContent.replace(
      /<a href="latest\.html" class="left-button spring-button">Click here to read the latest chapter<\/a>/,
      `<a href="${latestLink}" class="left-button spring-button" target="_blank">Click here to read the latest chapter</a>`
    );
    
    // Write the updated content back to index.html
    fs.writeFileSync(indexPath, updatedContent);
    console.log('index.html updated with direct link to latest chapter!');
  } catch (err) {
    console.error('Error updating index.html:', err);
  }
}

getLatestChapter();