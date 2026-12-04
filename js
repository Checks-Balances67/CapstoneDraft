(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#site-navigation');
  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const expanded = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!expanded));
      navigation.classList.toggle('is-open', !expanded);
    });
    navigation.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        menuButton.setAttribute('aria-expanded', 'false');
        navigation.classList.remove('is-open');
      }
    });
  }
  const form = document.querySelector('#budget-form');
  const result = document.querySelector('#planner-result');
  if (!form || !result) return;
  const currency = new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const income = Number(form.elements.income.value);
    const needs = Number(form.elements.needs.value);
    const wants = Number(form.elements.wants.value);
    const savings = Number(form.elements.saving.value || 0);
    const remaining = income - needs - wants - savings;
    result.hidden = false;
    result.classList.toggle('is-warning', remaining < 0);
    result.innerHTML = remaining < 0
      ? `<strong>Your plan is ${currency.format(Math.abs(remaining))} over income.</strong> That’s useful information, not a failure. Review the estimates and see what might be flexible.`
      : `<strong>${currency.format(remaining)} left to assign.</strong> You’ve accounted for your income, needs, wants, and goals. Consider a cushion for costs that change from month to month.`;
  });
})();
