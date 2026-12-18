const form = document.querySelector('#form');
const list = document.querySelector('#expenses');
const total = document.querySelector('#total');
const empty = document.querySelector('#empty');
const money = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB' });
let expenses = [];

try {
  expenses = JSON.parse(localStorage.getItem('expenses') || '[]');
} catch {
  expenses = [];
}

function render() {
  list.replaceChildren();
  for (const [index, expense] of expenses.entries()) {
    const item = document.createElement('li');
    const text = document.createElement('span');
    text.textContent = expense.name + ' — ' + money.format(expense.cents / 100);
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'Удалить';
    remove.addEventListener('click', () => {
      expenses.splice(index, 1);
      save();
    });
    item.append(text, remove);
    list.append(item);
  }
  empty.hidden = expenses.length > 0;
  total.value = money.format(expenses.reduce((sum, item) => sum + item.cents, 0) / 100);
}

function save() {
  localStorage.setItem('expenses', JSON.stringify(expenses));
  render();
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(form);
  const name = fields.get('name').trim();
  const cents = Math.round(Number(fields.get('amount')) * 100);
  if (!name || !Number.isSafeInteger(cents) || cents <= 0) return;
  expenses.push({ name, cents });
  save();
  form.reset();
  form.elements.name.focus();
});

render();
