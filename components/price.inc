<section class="aid" aria-label="月费换算器" hidden>
  <header>把结账金额换算成人民币</header>
  <div class="fields">
    <label>含税总额（美元）<input type="number" min="0" max="999999" step="0.01" inputmode="decimal" value="20"></label>
    <label>账单汇率（元 / 美元）<input type="number" min="0.0001" max="1000" step="any" inputmode="decimal" value="7.2"></label>
    <label>额外手续费率（%）<input type="number" min="0" max="100" step="any" inputmode="decimal" value="0"></label>
  </div>
  <output aria-live="polite"></output>
  <small>美元总额 × 汇率 ×（1 + 费率）。如果汇率已含费用，手续费填 0。示例不代表实时汇率。</small>
</section>
