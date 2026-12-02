const scenarios = {
  accept: {
    verdict: 'ACCEPT',
    reason: 'Verificările obligatorii au trecut, iar evaluarea agregată permite continuarea înscrierii.',
  },
  review: {
    verdict: 'REVIEW',
    reason: 'Sesiunea intră în coada de revizuire. Un operator poate verifica motivele și dovezile disponibile.',
  },
};

const buttons = document.querySelectorAll('[data-case]');
const verdict = document.querySelector('#verdict');
const reason = document.querySelector('#reason');

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const scenario = scenarios[button.dataset.case];
    buttons.forEach((choice) => {
      choice.setAttribute('aria-pressed', String(choice === button));
    });
    verdict.textContent = scenario.verdict;
    reason.textContent = scenario.reason;
  });
});
