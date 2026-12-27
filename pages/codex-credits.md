---
slug: codex-credits
published: 2026-12-27
title: Codex 点数怎么充值？余额查询、自动加购和扣点核对
nav: Codex 点数
description: 从 ChatGPT 用量和 Codex 的 Usage & Billing 查剩余点数，按一次任务的前后读数对账。分清自动使用已有点数、自动补购和手动加购，找出充值后余额仍不对的原因。
keywords: Codex 点数购买, Codex 余额查询, Codex credits, Codex 自动充值, Codex 额度用完了怎么办
cta: OKAI66 · 查看第三方 Codex 点数说明
cta_url: https://okai66.com/codex-credits?utm_source=imi0801-recharge-guide&utm_medium=readme&utm_campaign=codex-credits&utm_content=r04_sticky_codex
---

# Codex 点数怎么充值？先查余额，再决定要不要开自动加购

> 最后更新：2026 年 12 月 27 日。这里讨论用 ChatGPT 账号登录 Codex 后的用量点数，不是 API Key 的预付费。

**打开 ChatGPT 的「设置 → 用量」，或 Codex 应用的 Usage & Billing，查看剩余内含用量、重置时间和 credits 余额。** 如果一小时后就重置、任务也不赶，等一等可能一分钱都不用花。需要马上继续时，再看当前账号是否有购买点数的选项。

**👉 [OKAI66｜核对第三方 Codex 点数规格和费用](https://okai66.com/codex-credits?utm_source=imi0801-recharge-guide&utm_medium=readme&utm_campaign=codex-credits&utm_content=r04_article_top_codex)**

这是商业合作入口，不是 OpenAI 的用量页。已经付款的人请先看原订单和账号读数；不要把 API Key、Session 或登录验证码发给任何人。

## 看见哪一行，才知道钱该花在哪里？

| 所在位置 | 能确认什么 | 下一步 |
|---|---|---|
| 用量窗口和 Reset 时间 | 套餐内含用量何时恢复 | 能等就等；换个更短的任务前也先看余量 |
| Usage 里的 credits | 当前账号或工作区可用的额外点数 | 有余额先查扣点记录，不急着再买 |
| Billing 里的美元 Balance | 可用于符合条件购买的资金 | 不等于已经买到了点数 |
| API 组织的 Billing | 通过 API Key 调用的开发者账单 | 核对组织和项目，不按个人 Codex 用量处理 |

如果你在 Business 工作区，余额来自工作区点数池，还受个人消费限制影响。工作区有点数、自己却无法继续，先请管理员查限额，给个人账号加购不解决这个问题。

## 手动购买前后，各留一次读数

1. **买前**：在正确的个人账号下记下时间、点数余额、重置时间。暂停其他并发任务，看看有没有负余额。
2. **结账**：如果界面提供购买选项，核对点数数量、实际扣款币种和金额，确认是单次购买还是开启自动补购。没有入口时不要从别人的截图推断自己也能买。
3. **买后**：回到同一用量页，按购买记录与任务记录核算余额。不要只盯着套餐剩余百分比，它可能完全不变。

例如，开始时还有 18 点，一次买入 100 点，随后任务支出 26 点，期末应为 **18 + 100 − 26 = 92 点**。若任务还在并发运行，等记录完整后再比。若起始余额是 −8 点，买入 100 点、没有新消耗，结果同样是 92 点。两种情况都不代表商家少交了 8 点。

## 为什么关了自动充值，Codex 还在扣点？

**自动使用余额与自动花钱购买是两个动作。** 达到内含上限后继续执行符合条件的任务，Codex 可能使用你已经买过的点数。关掉自动加购只阻止自动买新点数，不会冻结现有点数。想暂停消耗，还要检查是否有进行中的任务。

若开启自动补购，注意区分“低于多少触发”和“补到多少”。假设触发线 50 点、目标 200 点、当前 35 点，理论缺口是 165 点，不是再加 200 点。实际购买受账户选项和月度限制影响。**开启时就低于触发线，可能马上产生一笔新购买。** 单次手动购买也不要当成受自动加购上限保护。

## 常见问题 FAQ

### Q：Codex 充值后 5 小时用量还是 0，失败了吗？

不能只看百分比。加购的是点数，不一定重置内含用量窗口。先在同一工作区核对点数余额、购买历史和实际任务是否可继续。

### Q：100 点能换多少 Token？

没有跨模型通用的兑换比。输入、缓存输入、输出和模型设置都可能影响用量。可用[同类任务前后两次读数](https://imi0801.github.io/chatgpt-plus-recharge-guide/codex-tokens/)估自己的工作量。

### Q：点数、升级 Pro 和等重置，怎么选？

临时赶一次交付，先估这次需要补的点数费用。连续几个周期都在加购，再把每月点数实付合计与同周期的[升档成本](https://imi0801.github.io/chatgpt-plus-recharge-guide/pro-cost/)对比。能等重置就没有这笔增量支出。

## 资料来源

[OpenAI：点数计费、手动购买与自动补购](https://help.openai.com/en/articles/12642688-chatgpt-rate-card-for-plus-pro-and-business) · [ChatGPT 资金余额](https://help.openai.com/en/articles/20001508-using-your-chatgpt-balance) · [Codex 与 ChatGPT 套餐](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)。演算数字仅用于说明，商家服务不能改变产品资格或地区限制。
