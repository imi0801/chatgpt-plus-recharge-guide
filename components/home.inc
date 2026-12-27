<section class="aid" aria-label="比价核对" hidden>
  <header>两份报价，按同一个月算</header>
  <label>表格突出显示
    <select aria-label="突出显示报价" id="plan">
      <option>Plus</option><option>Pro 100</option><option>Pro 200</option>
    </select>
  </label>
  <div class="fields">
    <label>报价 A（默认 OKAI66，元）<input type="number" min="0" max="999999" step="0.01" value="165" inputmode="decimal"></label>
    <label>报价 B（默认样本 1，元）<input type="number" min="0" max="999999" step="0.01" value="179" inputmode="decimal"></label>
  </div>
  <output aria-live="polite"></output>
  <small>切换档位时使用表中前两行的公开价。若另收手续费，请把报价改成含费总额。只比较同档、同月、同一账号归属的价格，不能据此判断安全性。</small>
</section>
