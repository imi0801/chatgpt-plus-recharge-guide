// No requests, storage or account details. The text remains useful without JS.
(() => {
  const tool = document.querySelector('.aid');
  if (!tool) return;
  const inputs = Array.from(tool.querySelectorAll('input'));
  const result = tool.querySelector('output');
  const yuan = value => value.toLocaleString('zh-CN', {style:'currency',currency:'CNY'});
  const kind = tool.dataset.compare;
  const cents = amount => Math.round(amount * 100);
  function difference(a, b, names) {
    const gap = a - b;
    if (!gap) return '两份金额相同。';
    return names[gap < 0 ? 0 : 1] + '每月少付 ' + yuan(Math.abs(gap) / 100) + '。';
  }
  function update() {
    if (!inputs.length) {
      result.textContent = Array.from(tool.querySelectorAll('select'), el => el.value).join('');
      return;
    }
    const invalid = inputs.some(el => !el.validity.valid ||
      (el.value === '' ? (el.required || kind !== 'monthly') : !Number.isFinite(el.valueAsNumber)));
    if (invalid) {
      if (kind === 'renewals') result.textContent = '请填入非负金额（最多 2 位小数）和 1 至 36 之间的整月数。';
      else if (kind === 'quotes') result.textContent = '请填入两份非负月价，最多保留 2 位小数。';
      else result.textContent = '请检查金额、汇率和费率。金额不能为负，汇率必须大于 0。';
      return;
    }
    if (kind === 'renewals') {
      const [first,renew,fixed,months] = inputs.map(input => input.valueAsNumber);
      const a = Math.round(first * 100) + (months - 1) * Math.round(renew * 100);
      const b = months * Math.round(fixed * 100);
      result.textContent = months + ' 个月：A ' + yuan(a / 100) + '，B ' + yuan(b / 100)
        + (a === b ? '，总价相同。' : '，' + (a < b ? 'A' : 'B') + ' 少付 ' + yuan(Math.abs(a - b) / 100) + '。');
      return;
    }

    const [a,b,fee,other] = inputs.map(input => input.valueAsNumber);
    if (kind === 'monthly') {
      const bill = cents(a * b * (1 + fee / 100));
      result.textContent = '美元账单折合每月 ' + yuan(bill / 100) + '。'
        + (Number.isFinite(other) ? difference(bill, cents(other), ['美元账单', '人民币报价']) : '');
    } else {
      result.textContent = difference(cents(a), cents(b), ['A ', 'B ']);
    }
  }
  if (kind === 'quotes') {
    const plan = tool.querySelector('#plan');
    const sample = tool.querySelector('#quote-sample');
    const table = Array.from(tool.closest('article').querySelectorAll('table')).find(candidate =>
      candidate.rows.length === 4 && Array.from(plan.options).every((option, index) =>
        candidate.rows[0].cells[index + 1]?.textContent.trim() === option.textContent.trim()));
    if (!table) return;
    // Keep the visible Markdown table as the only source for all three quotes.
    const loadPlan = () => {
      const column = plan.selectedIndex + 1;
      const rows = [1, Number(sample.value)];
      const prices = rows.map(i => table.rows[i].cells[column].textContent.replace(/[¥,\s]/g, ''));
      for (const row of table.rows) {
        for (const cell of row.cells) {
          cell.classList.toggle('chosen', cell.cellIndex === column &&
            (row.rowIndex === 0 || rows.includes(row.rowIndex)));
        }
      }
      inputs.forEach((input, i) => { input.value = prices[i]; });
      update();
    };
    plan.addEventListener('change', loadPlan);
    sample.addEventListener('change', loadPlan);
    loadPlan();
  }
  tool.addEventListener('input', update);
  update();
  tool.hidden = false;
})();
