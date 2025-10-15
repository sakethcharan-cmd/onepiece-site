window.addEventListener('DOMContentLoaded', async () => {
  const latestChapterButton = document.querySelector('.latest-chapter-button');
  const powerRankingButton = document.getElementById('power-ranking');
  const mangaButton = document.getElementById('manga');
  const galleryButton = document.getElementById('gallery');
  const opbrButton = document.getElementById('opbr');
  const extraButton = document.getElementById('extra');

 
  setTimeout(() => {
    latestChapterButton.classList.add('show');
  }, 200);

  
  const topButtons = [powerRankingButton, mangaButton, galleryButton, opbrButton, extraButton];
  topButtons.forEach((btn, index) => {
    btn.style.opacity = 0;
    btn.style.transform = 'translateY(-10px)';
    setTimeout(() => {
      btn.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      btn.style.opacity = 1;
      btn.style.transform = 'translateY(0)';
    }, 400 + index * 200);
  });

 
  try {
    const response = await fetch('latest.json');
    const data = await response.json();

    if (data.latestLink) {
      latestChapterButton.textContent = `Click here to read Chapter ${data.chapterNumber || ''}`;
      latestChapterButton.addEventListener('click', () => {
        window.open(data.latestLink, '_blank');
      });
    }
  } catch (err) {
    console.error('Error loading latest.json:', err);
    latestChapterButton.textContent = 'Error loading latest chapter';
  }

  
  powerRankingButton.addEventListener('click', () => {
    window.open('https://tiermaker.com/categories/anime-and-manga/the-strongest-one-piece-characters-18125349', '_blank');
  });

  mangaButton.addEventListener('click', () => {
    window.open('https://w48.onepiece-manga-online.net/');
  }
  );
  galleryButton.addEventListener('click', () => {
    window.open('https://onepiece.fandom.com/wiki/Category:Character_Galleries');
  } 
)

  opbrButton.addEventListener('click', () => {
    window.open('https://opbr-en.bn-ent.net/');
  })}); 
