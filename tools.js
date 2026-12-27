// No requests, storage or account details. The text remains useful without JS.
(() => {
  const tool = document.querySelector('.aid');
  if (!tool) return;
  const inputs = Array.from(tool.querySelectorAll('input'));
  const result = tool.querySelector('output');
  const yuan = value => value.toLocaleString('zh-CN', {style:'currency',currency:'CNY'});
  function update() {
    if (!inputs.length) {
      result.textContent = Array.from(tool.querySelectorAll('select'), el => el.value).join('');
      return;
    }
    if (inputs.some(el => !el.value || !el.validity.valid || !Number.isFinite(el.valueAsNumber))) {
      result.textContent = tool.dataset.compare === 'renewals'
        ? '请填入非负金额（最多 2 位小数）和 1 至 36 之间的整月数。'
        : '请填入有效的非负金额和费率，汇率必须大于 0。';
      return;
    }
    if (tool.dataset.compare === 'renewals') {
      const [first,renew,fixed,months] = inputs.map(input => input.valueAsNumber);
      const a = Math.round(first * 100) + (months - 1) * Math.round(renew * 100);
      const b = months * Math.round(fixed * 100);
      result.textContent = months + ' 个月：A ' + yuan(a / 100) + '，B ' + yuan(b / 100)
        + (a === b ? '，总价相同。' : '，' + (a < b ? 'A' : 'B') + ' 少付 ' + yuan(Math.abs(a - b) / 100) + '。');
      return;
    }

    const [a,b,fee] = inputs.map(input => input.valueAsNumber);
    if (inputs.length === 3) {
      result.textContent = '预计每月实付 ' + yuan(a*b*(1+fee/100));
    } else {
      const gap = Math.round(a*100)-Math.round(b*100);
      result.textContent = gap === 0 ? '两份报价相同。' :
        '报价 ' + (gap < 0 ? 'A' : 'B') + ' 每月少付 ' + yuan(Math.abs(gap)/100);
    }
  }
  const plan = document.getElementById('plan');
  if (plan) {
    const table = document.querySelector('article table, main table, table');
    if (table && table.rows.length >= 4) {
      const loadPlan = () => {
        const column = plan.selectedIndex + 1;
        for (const row of table.rows) {
          for (const cell of row.cells) cell.classList.toggle('chosen', cell.cellIndex === column);
        }
        inputs.forEach((input, i) => {
          const price = table.rows[i+1].cells[column].textContent.replace(/[^0-9.]/g, '');
          if (price) input.value = price;
        });
        update();
      };
      plan.addEventListener('change', loadPlan);
      loadPlan();
    }
  }
  tool.addEventListener('input', update);
  update();
  tool.hidden = false;
})();
