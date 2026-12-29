<section class="aid" aria-label="月费换算器" data-compare="monthly" hidden>
  <header>算月费：美元账单和人民币报价差多少？</header>
  <div class="fields">
    <label>含税总额（美元）<input type="number" min="0" max="999999" step="0.01" inputmode="decimal" required value="20"></label>
    <label>账单汇率（元 / 美元）<input type="number" min="0.0001" max="1000" step="any" inputmode="decimal" required value="7.2"></label>
    <label>额外手续费率（%）<input type="number" min="0" max="100" step="any" inputmode="decimal" required value="0"></label>
    <label>另一份含费月价（元，选填）<input type="number" min="0" max="999999" step="0.01" inputmode="decimal" placeholder="填收银台最终金额"></label>
  </div>
  <output aria-live="polite"></output>
  <small>美元总额 × 汇率 ×（1 + 费率）。如果汇率已含费用，手续费填 0。最后一栏只填同档、同周期的实付。示例汇率非实时，计算只在本页进行。</small>
</section>
