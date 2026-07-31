document.addEventListener('DOMContentLoaded', async () => {
  const greeting = document.getElementById('greeting');
  const subtitle = document.getElementById('subtitle');

  try {
    const response = await fetch('./data.json');
    const data = await response.json();

    if (greeting) {
      greeting.textContent = data.title || 'Hello World';
    }

    if (subtitle) {
      subtitle.textContent = data.subtitle || 'A simple JavaScript starter project.';
    }
  } catch (error) {
    console.warn('Could not load data.json. Using fallback content.', error);

    if (greeting) {
      greeting.textContent = 'Hello World';
    }

    if (subtitle) {
      subtitle.textContent = 'A simple JavaScript starter project.';
    }
  }
});
