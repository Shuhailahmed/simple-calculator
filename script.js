const display = document.getElementById('display');
let current = '';

document.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', () => {
    const val = btn.getAttribute('data-val');
    const op = btn.getAttribute('data-op');

    if (val) {
      current += val;
      display.value = current;
    } else if (op) {
      current += op;
      display.value = current;
    } else if (btn.id === 'dot') {
      current += '.';
      display.value = current;
    } else if (btn.id === 'equals') {
      try {
        display.value = eval(current);
        current = display.value;
      } catch {
        display.value = 'Error';
        current = '';
      }
    } else if (btn.id === 'clear') {
      current = '';
      display.value = '';
    }
  });
});