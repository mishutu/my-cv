const button = document.querySelector('#theme-btn');

button.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  let text = button.textContent;
  if (text.toLowerCase() === 'тъмен режим') {
    button.textContent = "Светъл режим";
  } else {
    button.textContent = "Тъмен режим";
  }
});

const form = document.querySelector('form');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const message = document.querySelector('#message').value;
  const name = document.querySelector('#name').value;
  const feedback = document.querySelector('#form-feedback');
  if (message.length < 10) {
    feedback.textContent = 'Съобщението трябва да е поне 10 символа.';
    feedback.style.color = 'red';
  } else {
    feedback.textContent = `Благодаря, ${name}! Съобщението е изпратено.`;
    feedback.style.color = 'green';
    form.reset();
  }

});