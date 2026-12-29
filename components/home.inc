<section class="aid" aria-label="比价核对" data-compare="quotes" hidden>
  <header>同一个月，实际差多少钱？</header>
  <div class="fields">
    <label>套餐档位
      <select id="plan">
        <option>Plus</option><option>Pro 100</option><option>Pro 200</option>
      </select>
    </label>
    <label>与 OKAI66 对比
      <select id="quote-sample">
        <option value="2">匿名样本 1</option><option value="3">匿名样本 2</option>
      </select>
    </label>
    <label>A · OKAI66（元）<input type="number" min="0" max="999999" step="0.01" inputmode="decimal" required></label>
    <label>B · 所选样本（元）<input type="number" min="0" max="999999" step="0.01" inputmode="decimal" required></label>
  </div>
  <output aria-live="polite"></output>
  <small>初始值是表中商品价。可改成两份含费实付，切换选项会重置金额。仅在本页计算，不上传或保存输入。</small>
</section>
