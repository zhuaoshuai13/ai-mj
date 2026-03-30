## Context

当前麻将记分系统已经具备首页统计、统计页录入和本地缓存能力，但 UI 仍然是首版实现风格，和 `mj.pen` 展示出来的麻将主题视觉语言差距较大。`mj.pen` 的主要特征包括浅玉色背景、白色浮层卡片、浅绿主色、低对比描边、大圆角和轻雾感阴影，这些特征需要跨首页、统计页、导航和表单控件统一落地。

这次改动不改变现有本地缓存数据模型，也不改变筛选与统计规则，重点在展示层重构和交互体验升级。新增要求里有两项会明显影响实现结构：一是所有选择型控件都不能继续使用原生 `select`，二是需要用 GSAP 为关键界面切换提供高质量动画。

## Goals / Non-Goals

**Goals:**
- 将现有页面整体视觉风格对齐到 `mj.pen` 的麻将主题方向。
- 封装统一的自定义下拉组件，替换现有原生 `select`。
- 用 GSAP 给页面首屏、卡片和下拉交互增加克制且高性能的动画。
- 保持现有业务数据结构、表单含义和统计口径不变。

**Non-Goals:**
- 不新增后端接口、数据同步或新的结算规则。
- 不重做信息架构，首页和统计页的核心功能保持不变。
- 不把动画扩展到所有元素，避免过度装饰和性能浪费。
- 不在本期引入复杂图表库或整套第三方 headless UI 框架。

## Decisions

### Decision: Extract Mahjong theme tokens from `mj.pen` into shared CSS variables
- 参考 `mj.pen` 中的 `--mahjong-bg`、`--mahjong-surface`、`--mahjong-line`、`--mahjong-primary`、`--mahjong-primary-soft`、`--mahjong-primary-tint` 和 `--mahjong-text` 等变量，整理为应用级样式 token。
- 全局样式和共享组件统一消费这些 token，而不是在页面组件里散落硬编码颜色。
- 这样既能更接近设计稿风格，也能让后续卡片、提示条、按钮和标签保持统一。

Alternatives considered:
- 仅手动调整现有页面 className。实现更快，但会导致视觉规则分散且后续难维护。
- 完整照搬 `.pen` 中所有 token。这样最“像设计稿”，但当前项目范围不需要一次引入全部变量。

### Decision: Build a shared custom dropdown primitive instead of native selects
- 针对首页筛选和统计页表单新增统一的下拉选择组件，采用按钮触发器 + 浮层选项面板的结构。
- 组件需要支持当前值显示、选中状态、点击外部关闭和选择后收起等基础行为。
- 这样可以保证交互和视觉完全可控，并复用在首页过滤器、麻将种类选择、自摸规则选择等位置。

Alternatives considered:
- 继续使用原生 `select` 配合样式覆盖。浏览器差异大，无法满足“不要使用原生 select”的要求。
- 引入完整下拉 UI 库。能加快实现，但当前项目体量较小，且主题风格会更受库限制。

### Decision: Use GSAP only for high-value motion paths
- 仅在关键区域使用 GSAP，例如页面首屏内容入场、统计卡片渐进出现、下拉面板展开收起、提交成功提示或列表轻量更新。
- 动画时长和位移保持克制，优先使用透明度、轻微位移和缩放，不引入重型时间线或过多并发动画。
- 这样可以在提升质感的同时控制实现复杂度和前端性能成本。

Alternatives considered:
- 只使用 CSS transition。对简单 hover 足够，但对下拉展开、分组入场和可控时序不够灵活。
- 为每个交互都增加 GSAP 动画。视觉上可能更“炫”，但会破坏节奏，也更容易造成性能浪费。

### Decision: Respect reduced motion and keep animation client-scoped
- GSAP 相关逻辑只放在需要交互和浏览器能力的 client components 中。
- 对系统 `prefers-reduced-motion` 做兼容，必要时禁用或压缩非关键动画。
- 这样既符合 React/Next 的 client boundary 约束，也降低对无障碍体验的影响。

Alternatives considered:
- 在服务端组件或全局无差别加载动画逻辑。会扩大客户端 bundle，也不利于精准控制动画边界。

## Risks / Trade-offs

- [自定义下拉比原生控件更复杂] -> 通过封装共享 primitive 控制复杂度，并优先覆盖当前项目真实需要的交互状态。
- [GSAP 增加依赖和客户端代码体积] -> 只在高价值交互点使用，避免把所有页面都变成重动画页面。
- [视觉改动跨度大，容易影响已有布局] -> 先抽取 token 和共享组件，再逐页替换，避免一次性散改。
- [动效过多会干扰录入效率] -> 约束动画时长和触发范围，把反馈放在“增强理解”而不是“制造表演”上。

## Migration Plan

1. 新增麻将主题 token，并把全局基础样式替换为 `mj.pen` 风格方向。
2. 封装共享自定义下拉组件，先替换首页筛选和统计页表单中的原生 `select`。
3. 逐页替换卡片、按钮、空状态和导航样式，统一为新的视觉系统。
4. 在首页与下拉等高价值节点接入 GSAP 动效，并补充 reduced-motion 兼容。
5. 完成后通过 lint、build 和人工交互检查确认视觉和交互都没有回归。

## Open Questions

- 右上角页面菜单是否也需要与新的自定义下拉组件完全复用同一套 primitive，当前设计倾向于复用以保证统一。
- 首版 GSAP 动效是否需要覆盖“最近记录”列表插入动画，当前设计建议作为加分项而非必需项。
