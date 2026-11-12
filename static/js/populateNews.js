fetch('/news.json')
  .then(response => response.json())
  .then(data => {
    const newsContainer = document.getElementById('news-container');
    const currentDate = new Date();

    data.forEach(news => {
      const element = document.createElement('article');
      element.className = 'news-item';

      // Convert date string to Date object
      let newsDate = new Date(news.date);

      // Calculate the difference in days
      let differenceInDays = Math.floor((currentDate - newsDate) / (1000 * 60 * 60 * 24));

      // Check if the date is within 90 days
      let newTag = (differenceInDays <= 90) ? '<span class="news-badge">New</span>' : '';

      // Set inner HTML of the element
      element.innerHTML = `<time class="news-date" datetime="${news.date}">${news.date}</time><div class="news-content"><p>${news.text} ${newTag}</p></div>`;

      newsContainer.appendChild(element);
    });
  })
  .catch(error => console.error('Error loading news:', error));
