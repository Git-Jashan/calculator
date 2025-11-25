const screen = document.querySelector('.screen');

const Buttons = document.querySelectorAll('.btns button:not(#equals):not(#clear):not(#allClear)');


function autoCalculateIfNeeded() {
  const expr = screen.textContent;

  const ops = ['+', '-', 'x', '/'];
  let index = -1;

  for (const op of ops) {
    const pos = expr.indexOf(op);
    if (pos > 0) {
      index = pos;
      break;
    }
  }

  if (index === -1) return;

  const leftStr = expr.slice(0, index);
  const sign  = expr[index];
  const rightStr = expr.slice(index + 1);
  if (rightStr === '') return;           

  const left  = Number(leftStr);
  const right = Number(rightStr);
  if (isNaN(left) || isNaN(right)) return;

  let result;
  switch (sign) {
    case '+': result = left + right; break;
    case '-': result = left - right; break;
    case 'x': result = left * right; break;
    case '/': result = left / right; break;
  }

  if (!isFinite(result)) {
    screen.textContent = 'Error';
  } else {
    screen.textContent = result;
  }
}


for (let btn of Buttons) {
    btn.addEventListener('click', () => {

        let value = btn.textContent;
        let current = screen.textContent;
        let lastChar = current.slice(-1);

        if ((lastChar === '+' || lastChar === '-' || lastChar === 'x' || lastChar === '/' || lastChar === '.') &&
            (value === '+' || value === '-' || value === 'x' || value === '/' || value === '.')) {
            return;
        }

        if (value === '.') {
            const lastPlus  = current.lastIndexOf('+');
            const lastMinus = current.lastIndexOf('-');
            const lastMul   = current.lastIndexOf('x');
            const lastDiv   = current.lastIndexOf('/');

            const lastOpIndex = Math.max(lastPlus, lastMinus, lastMul, lastDiv);

            const currentNumber = current.slice(lastOpIndex + 1);

            if (currentNumber.includes('.')) {
                return;
            }
        }

        if (value === '+' || value === '-' || value === 'x' || value === '/') {
            if (current === '' && value !== '-') return;

            autoCalculateIfNeeded();

            if (!['+', '-', 'x', '/'].includes(screen.textContent.slice(-1))) {
                screen.textContent += value;
            }
            return;
        }
                                                                                                                                                                                                                                                                                       
       screen.textContent += btn.textContent;
    });
}

const equalBtn = document.querySelector('#equals');
const clearBtn = document.querySelector('#clear');
const allClearBtn = document.querySelector('#allClear');

clearBtn.addEventListener('click',() => {screen.textContent = screen.textContent.slice(0,-1)});

allClearBtn.addEventListener('click',() => {screen.textContent =""});

equalBtn.addEventListener('click',() => {
    const expr = screen.textContent;
    if (!expr) return;

  
    const ops = ['+', '-', 'x', '/'];
    let opIndex = -1;
    for (const op of ops) {
      opIndex = Math.max(opIndex, expr.lastIndexOf(op));
    }
    if (opIndex === -1) return;

    const leftStr = expr.slice(0, opIndex);
    const sign = expr[opIndex];
    const rightStr = expr.slice(opIndex + 1);
    if (rightStr === '') return;

    const left  = Number(leftStr);
    const right = Number(rightStr);

    if (isNaN(left) || isNaN(right)) {
      screen.textContent = 'Error';
      return;
    }

    let result;
    switch (sign) {
        case '+': result = left + right; break;
        case '-': result = left - right; break;
        case 'x': result = left * right; break;
        case '/': result = right === 0 ? NaN : left / right; break;
    }

    screen.textContent = isFinite(result) ? result : 'Error';
})

//keyboard
window.addEventListener('keydown', (e) => {
  const key = e.key;

  if (/[0-9.+\-x\/]/.test(key)) {
    const op = key === '*' ? 'x' : key;
    const btn = [...Buttons].find(b => b.textContent === op);
    if (btn) btn.click();
    return;
}
  
  if (key === '=' || key === 'Enter') {
    equalBtn.click();
    return;
  }

  if (key === 'Backspace') {
    clearBtn.click();
    return;
  }

  if (key === 'Escape') {
    allClearBtn.click();
    return;
  }
});
