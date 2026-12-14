---
name: build-glassmorphism-ui-zh
description: "用中文设计、实现、重构和审查可投入生产的透明玻璃、毛玻璃、玻璃拟态、亚克力与 Apple Liquid Glass 风格界面，覆盖 HTML/CSS、Tailwind CSS、React/Next.js、Vue/Nuxt、Svelte/SvelteKit、Angular、React Native/Expo、Flutter 和 SwiftUI。用户提到 glassmorphism、backdrop blur、translucent panels、transparent glass UI、frosted glass、acrylic、liquid glass、Apple 液态玻璃、毛玻璃、玻璃拟态、透明玻璃，或要求把这类视觉风格应用于前端、组件库、页面、应用或设计系统时使用。"
---

# Build Glassmorphism UI

## 目标

把透明玻璃当作一套有层级、可降级的界面材质，而不是给每个容器随手加模糊。优先交付可读、可操作、可维护且性能可接受的界面；保留项目现有框架、组件语义、设计 token 和交互行为。

默认实现经典 frosted glass。用户明确要求 Apple 风格或 Liquid Glass 时，先把页面拆成内容层与悬浮的功能层，再为导航和控件实现有边缘透镜感、环境反射与交互响应的材质。只有平台具备相应能力时，才升级到 SVG、shader 或原生液态玻璃方案。明确把 Web 上的实现称为 approximation，不要暗示 CSS 模糊等同于 Apple 的系统级逐像素渲染。

## 工作流

1. 先检查项目，再写代码。
   - 识别框架及版本、渲染方式、样式方案、主题系统、组件库、浏览器或平台支持范围。
   - 查找现有 surface、card、dialog、navigation、sidebar、popover、token 和 class 合并工具。
   - 沿用现有依赖与组件原语。不要只为玻璃效果更换技术栈或安装组件库。
   - 标出真正需要玻璃层级的位置。普通 frosted 界面可选择顶部导航、侧栏、少量卡片、浮层或模态框；不要把所有元素都做成玻璃。
   - 若目标是 Apple Liquid Glass，先分类：正文、列表、聊天回答和数据卡属于内容层；导航、工具栏、标签栏、搜索/输入控件、菜单和悬浮操作属于功能层。默认只让功能层使用液态玻璃。

2. 选择材质等级。
   - `opaque fallback`：高对比实色表面；无模糊支持、减少透明度、高对比模式或低性能设备使用。
   - `frosted`：半透明填充、背景模糊、轻微饱和、细边框和柔和阴影；默认使用。
   - `layered`：在 frosted 上增加克制的高光、内阴影、微弱噪声或渐变；只用于品牌化重点区域。
   - `liquid`：增加折射、位移、色散或指针响应；只在明确请求、兼容性已验证且存在可靠 fallback 时使用。
   - 对 Apple 风格再选择 `regular` 或 `clear`：默认用可读性更稳的 regular；只有背景富含色彩和结构、前景内容很少且对比已经验证时才用 clear。

3. 先建立有景深的背景。
   - 使用内容、图片、mesh/radial gradient 或相邻色块制造可被模糊的层次。
   - 避免在完全纯色背景上堆高 blur；这只会增加渲染成本而没有视觉收益。
   - 保证背景即使被玻璃遮挡也不干扰正文可读性。

4. 定义一套共享 token，再创建表面原语。
   - 最多使用 `soft`、`regular`、`strong` 三档强度。
   - 统一圆角、边框、高光、阴影、文本色和暗色模式；不要逐组件散落 magic numbers。
   - 先创建 `GlassSurface` 或等价原语，再组合 card、nav、dialog 等业务组件。

5. 完成降级、可访问性与性能处理。

6. 在真实页面、真实背景、明暗主题和移动尺寸中验证；运行项目已有 lint、typecheck 和测试。

## Web 基础材质

把下面的 token 和基础类作为起点，并根据现有设计系统调整。让实色 fallback 成为默认值，再用 `@supports` 渐进增强。

```css
:root {
  color-scheme: light;
  --glass-fill: rgb(255 255 255 / 0.56);
  --glass-fill-strong: rgb(255 255 255 / 0.72);
  --glass-fallback: rgb(248 250 252 / 0.96);
  --glass-border: rgb(255 255 255 / 0.42);
  --glass-highlight: rgb(255 255 255 / 0.62);
  --glass-text: #0f172a;
  --glass-muted: #334155;
  --glass-focus: #2563eb;
  --glass-shadow: 0 18px 50px rgb(15 23 42 / 0.18);
  --glass-blur: 18px;
  --glass-saturate: 140%;
  --glass-radius: 20px;
}

[data-theme="dark"],
.dark {
  color-scheme: dark;
  --glass-fill: rgb(15 23 42 / 0.54);
  --glass-fill-strong: rgb(15 23 42 / 0.70);
  --glass-fallback: rgb(15 23 42 / 0.96);
  --glass-border: rgb(255 255 255 / 0.16);
  --glass-highlight: rgb(255 255 255 / 0.22);
  --glass-text: #f8fafc;
  --glass-muted: #cbd5e1;
  --glass-focus: #60a5fa;
  --glass-shadow: 0 20px 60px rgb(0 0 0 / 0.38);
}

.glass-surface {
  position: relative;
  isolation: isolate;
  color: var(--glass-text);
  background: var(--glass-fallback);
  border: 1px solid var(--glass-border);
  border-radius: var(--glass-radius);
  box-shadow: var(--glass-shadow);
  background-clip: padding-box;
}

@supports ((-webkit-backdrop-filter: blur(1px)) or (backdrop-filter: blur(1px))) {
  .glass-surface {
    background: var(--glass-fill);
    -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
    backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
  }

  .glass-surface[data-strength="strong"] {
    background: var(--glass-fill-strong);
    --glass-blur: 24px;
  }

  .glass-surface[data-strength="soft"] {
    --glass-blur: 12px;
  }
}

.glass-surface[data-highlight="true"]::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  pointer-events: none;
  background: linear-gradient(135deg, var(--glass-highlight), transparent 42%);
  opacity: 0.46;
}

.glass-control:focus-visible,
.glass-surface:focus-visible {
  outline: 3px solid var(--glass-focus);
  outline-offset: 2px;
}

[data-transparency="reduced"] .glass-surface,
.glass-surface[data-opaque="true"] {
  background: var(--glass-fallback);
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}

@media (prefers-reduced-transparency: reduce) {
  .glass-surface {
    background: var(--glass-fallback);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}

@media (forced-colors: active) {
  .glass-surface {
    color: CanvasText;
    background: Canvas;
    border: 1px solid CanvasText;
    box-shadow: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}
```

遵守这些材质规则：

- 把显式状态 selector 与 `@media` fallback 写成两个独立规则块；不要用逗号把普通 selector 和 at-rule 拼在一起。
- 保持正文和图标本身不透明；通过表面 tint 控制对比，不要把文字透明度调低来“融入玻璃”。
- 把正文对比度按最不利的动态背景计算，而不是只看某一张截图。正文至少达到 4.5:1，大字号至少达到 3:1。
- 让亮色和暗色主题分别拥有 tint、边框与阴影，不要只把同一组白色 alpha 反转。
- 保持边框细且高光克制。一个表面通常只需要一条 1px 边框和一个主阴影。
- 让伪元素使用 `pointer-events: none`。不要让装饰层阻挡链接、按钮或拖拽。
- 不要为了裁切圆角盲目给含 popover、menu 或 tooltip 的父组件加 `overflow: hidden`；需要时拆成视觉层和内容层。
- 不要使用 `filter: blur(...)` 制作玻璃表面；它会模糊元素自己的内容。使用 `backdrop-filter` 模糊元素背后的像素。
- 不要给整个 surface 设置 `opacity < 1`。这会连内容一起变淡，并可能建立新的 backdrop root；同样检查父级的 `filter`、`mask`、`clip-path`、`mix-blend-mode` 和相关 `will-change` 是否改变了背景采样边界。

## 框架适配

### HTML、CSS Modules、Sass 与 CSS-in-JS

- 直接复用 Web 基础材质；把主题 token 放在全局层，把 `.glass-surface` 放在共享样式或模块中。
- 在 CSS-in-JS 中同时写 `WebkitBackdropFilter` 和 `backdropFilter`，并保留实色 `backgroundColor`。
- 优先让 CSS 处理能力检测和主题。不要在 SSR render 阶段读取 `window` 或 `CSS.supports`。

### Tailwind CSS

使用现有 utilities 组合材质，并让无 blur 时的实色背景排在基础层：

```html
<section class="
  rounded-2xl border border-white/30 bg-white/90 text-slate-950
  shadow-[0_18px_50px_rgba(15,23,42,0.18)]
  supports-[backdrop-filter:blur(1px)]:bg-white/55
  supports-[backdrop-filter:blur(1px)]:backdrop-blur-xl
  supports-[backdrop-filter:blur(1px)]:backdrop-saturate-150
  dark:border-white/15 dark:bg-slate-950/90 dark:text-slate-50
  dark:supports-[backdrop-filter:blur(1px)]:bg-slate-950/55
">
  ...
</section>
```

- 把重复的长 class 收敛为项目已有 variant helper、组件 variant 或共享 CSS 类。
- 优先使用 Tailwind 内建 backdrop utilities；当前官方实现会组合 `--tw-backdrop-*` 并生成标准与 WebKit 属性。仍要按项目实际版本检查编译结果与目标 Safari。
- 在 Tailwind v4 设计系统中用 `--blur-glass-sm`、`--blur-glass`、`--blur-glass-lg` 等 theme token 统一强度，不要复用 spacing scale 表达 blur。
- 不要安装“glassmorphism plugin”来替代几个稳定的原生 utilities，除非项目已经采用该插件且维护状态可靠。

### React 与 Next.js

创建一个薄的语义封装并转发原生属性；只有消费者确实需要时才按项目 React 版本处理 ref。不要把整个效果写成每次 render 都创建的新 style object。

```tsx
import type { ComponentPropsWithoutRef } from "react";

type GlassSurfaceProps = ComponentPropsWithoutRef<"div"> & {
  strength?: "soft" | "regular" | "strong";
};

export function GlassSurface({
  className = "",
  strength = "regular",
  ...props
}: GlassSurfaceProps) {
  return (
    <div
      data-strength={strength}
      className={`glass-surface ${className}`.trim()}
      {...props}
    />
  );
}
```

- 在 Next.js 中让纯样式封装保持为 Server Component；只有交互确实需要 hooks 时才添加 `use client`。
- 在 MUI 中使用 `Paper`/`Box`、主题 `alpha()` 和 `sx`；在 Chakra 中使用 `Box`、语义 token 与 style props；在 shadcn/Radix 中只包裹视觉层，保留原语的 focus、ARIA、portal 和键盘行为。
- 把 `window`、`navigator`、`document`、`ResizeObserver`、指针追踪和 `CSS.supports` 放进 client effect 或 client-only 增强层；让服务端与首次客户端输出相同结构。不要用 UA sniffing 替代能力检测。
- 为每个 SVG filter 使用 `useId()` 或稳定唯一 ID。若项目使用 styled-components App Router registry，保留其服务端样式注入流程。
- 使用 Framer Motion 时只动画 `transform` 和 `opacity`。不要在滚动或 hover 中持续动画 blur radius、复杂 shadow 或 SVG displacement。

### Vue 与 Nuxt

使用单文件组件封装共享类，并让 props 只选择材质强度或语义标签：

```vue
<script setup lang="ts">
withDefaults(defineProps<{
  as?: string
  strength?: 'soft' | 'regular' | 'strong'
}>(), { as: 'div', strength: 'regular' })
</script>

<template>
  <component :is="as" class="glass-surface" :data-strength="strength">
    <slot />
  </component>
</template>
```

- 让 Nuxt SSR 输出稳定的初始材质；用 CSS media query 和 theme attribute 切换，不要造成 hydration mismatch。
- 把指针、尺寸测量和 `ResizeObserver` 放进 `onMounted`、`import.meta.client` 或 `.client.vue`。必须使用 `<ClientOnly>` 时，提供尺寸一致的静态 fallback，避免闪烁和布局偏移。
- 使用项目已有 scoped CSS、UnoCSS 或 Tailwind 约定，不要重复创建第二套 token 系统。

### Svelte 与 SvelteKit

- 使用共享 `.glass-surface` 和一个透传 attributes、children/snippet 的小组件；按项目的 Svelte 版本选择 legacy props 或 runes，不要混用语法。
- 让 SvelteKit 服务端直接输出 fallback；在客户端无需等待能力检测才显示内容。
- 只在 action、attachment 或 `onMount` 中访问 DOM；清理监听器，并用 `requestAnimationFrame` 合并高频指针更新。
- 只有明确需要跨框架分发时才导出 Web Component。对于 SVG displacement 或 WebGL liquid glass，提供普通 frosted slot 和无 shader fallback。

### Angular

- 优先用 host class、CSS variables 和内容投影创建 `GlassSurfaceComponent`，或在现有组件 host 上加 `.glass-surface`。
- 保持 Angular CDK overlay、focus trap、ARIA 和 portal 层级不变；不要把 blur 装饰层变成新的交互容器。

### React Native 与 Expo

- 使用项目现有的原生 blur 组件，例如已安装且目标平台确实支持的 `BlurView`。Web CSS 的 `backdrop-filter` 不能直接移植到原生视图。
- 把 blur 放在绝对定位的视觉层，内容和交互层放在其上；叠加半透明 tint、细边框和圆角裁切。
- 按已安装 SDK、iOS/Android 版本和新旧架构验证真实能力。某些实现会在 Android 或旧系统上退化为透明 View；始终准备实色 fallback，不要仅凭包名宣称跨平台原生模糊。
- 尊重系统“减少透明度”设置；若当前库暴露 fallback color 或 accessibility prop，直接使用，否则提供应用级 opaque material 开关。
- 避免在长列表的每一项都创建独立实时 blur；优先给导航、modal 和少量固定 surface 使用。

### Flutter

用 clip 精确限制 `BackdropFilter` 的采样范围：

```dart
ClipRRect(
  borderRadius: BorderRadius.circular(20),
  child: BackdropFilter(
    filter: ImageFilter.blur(sigmaX: 16, sigmaY: 16),
    child: DecoratedBox(
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.18),
        border: Border.all(
          color: Colors.white.withValues(alpha: 0.26),
        ),
      ),
      child: content,
    ),
  ),
)
```

- 根据项目 Flutter 版本把 `withValues(alpha:)` 调整为可用的颜色 API。
- 多个非重叠表面同时出现时，使用 `BackdropGroup` 与 `BackdropFilter.grouped` 共享采样；不要让重叠 filter 共用同一个 backdrop key。
- 只想模糊某个已知子 widget 时改用 `ImageFiltered`，不要为此使用更昂贵的 `BackdropFilter`。
- 交互 surface 在内容层使用透明 `Material` 与 `InkWell`，保留语义、焦点和涟漪。优先使用半透明颜色，不要额外包裹会触发 save layer 的 `Opacity` widget。
- 为高对比、低性能或用户选择提供不模糊的 `DecoratedBox` 变体。

### SwiftUI

- 优先使用系统 Material：`background(.ultraThinMaterial, in: RoundedRectangle(...))`，再加克制的 stroke 与 shadow。
- 不要在卡片自身调用 `.blur()`；这会模糊文字和控件，而不是只处理背后的内容。
- 读取 `accessibilityReduceTransparency`，在开启时把 Material 替换为足够不透明的 `Color`。
- 在 iOS 26+ 的明确 liquid-glass 需求中使用 `.glassEffect(.regular.tint(...).interactive(), in: ...)`；仅在适合的视觉背景上改用 clear 变体，并用 `#available(iOS 26, *)` 回退到 Material。
- 把多个需要共享采样、合并或 morph 的相邻玻璃元素放进 `GlassEffectContainer`。为插入、删除或形状变化建立稳定 identity，并在 `accessibilityReduceMotion` 开启时关闭 morph、视差和 3D 位移。
- 标准导航栏和工具栏优先沿用系统材质，不要再覆盖一层自定义玻璃。不要为了普通 frosted card 引入 shader 包。

## Apple Liquid Glass 与 Web 近似

Apple Liquid Glass 不是“更白、更模糊的卡片”。它是一层位于内容之上的功能材质，会借用下方内容的颜色与光线，同时保持控件可辨认。按以下顺序实现：

1. 先分层，再加材质。
   - 内容层承载文档、数据、回答、媒体和长列表，通常使用实色或普通内容 surface。
   - 功能层承载导航、侧栏、工具栏、标签栏、搜索/输入器、菜单、浮动按钮和临时控件，可悬浮在内容之上并让内容从下方滚过。
   - 不把每张内容卡都做成玻璃，不在玻璃面板里再嵌套多层玻璃。相邻小控件优先共享一个容器。

2. 组合完整光学栈，而不是只写 `backdrop-filter`。
   - `lens edge`：用亮暗相对的细边缘、内高光和克制阴影表达厚度；尺寸越大，边缘与阴影越柔和。
   - `environmental reflection`：让背景中的局部色彩和光源轻微映入表面；不要给所有玻璃固定同一种蓝紫渐变。
   - `adaptive tint`：根据明暗主题、背景复杂度和控件尺寸调整填充、对比、阴影与饱和度。正文和图标保持不透明。
   - `refraction`：CSS 只能用背景结构、局部高光和边缘位移暗示透镜；真正的逐像素折射、色散或形变需要 SVG displacement、canvas/WebGL shader 或原生 API。
   - 如果成品只有 blur + translucent fill，应准确称为 frosted glass，不要称为完整 Liquid Glass。

3. 让交互和光学属于同一个系统。
   - 指针或触摸靠近时，局部高光跟随接触点；按下时只做轻微压缩、亮度或 tint 变化，不要让文字本身扭曲。
   - 相邻控件展开、合并或切换时维持形状连续性；原生用 `GlassEffectContainer`，Web 可用共享容器与克制的 transform/opacity 动画近似。
   - 用 `requestAnimationFrame` 合并高频指针更新，并在离开、卸载或减少动效时清理或关闭响应。

4. 让背景帮助材质成立。
   - 玻璃后方需要有可采样的结构，例如内容滚动、图片边缘、柔和色块或 mesh；纯色背景不会产生可信折射感。
   - regular 是默认选择。clear 只用于色彩丰富但不嘈杂的背景和短小控件；背景不可控时提高 tint 或直接切换 opaque。

5. 保留平台与可访问性边界。
   - Web 先保留可独立工作的 frosted/opaque base，再叠加 SVG、shader 或指针增强。
   - 不要只用 `@supports (backdrop-filter: url(...))` 判断 SVG backdrop displacement：WebKit 可能接受语法却不渲染滤镜。优先使用经过验证的库级引擎门控与静态 fallback；不要自己维护宽泛的 UA 分支。
   - 为 Safari、Firefox、低端 GPU、SSR、截图测试、`prefers-reduced-motion`、减少透明度和强制色彩模式提供静态版本与手动实色开关。
   - 让所有光学伪元素、位移层和 shader canvas 不参与 hit testing，不改变可访问名称、焦点顺序或文字几何。
   - 不从未知 CDN 注入运行时代码。采用第三方实现前检查许可证、维护状态、包体积、平台限制与安全边界。

### Web 开源方案选择

- Apple 风格紧凑横条、胶囊按钮或工具栏优先采用圆角矩形 SDF 边缘折射：中心位移图保持中性，只在边缘带按距离场法线向内采样。完整算法、DOM 分层和首轮参数见 [references/sdf-edge-refraction.md](references/sdf-edge-refraction.md)；实现这类折射前必须读该参考。
- `Kyant0/AndroidLiquidGlass` 是 Compose Multiplatform/Skia 实现，不能作为 npm 包直接装入 React DOM。把它用于理解 SDF 法线、边缘镜片、色散、同法线高光和弹性互动；不要为了两块 Web 玻璃引入整套 Kotlin/Wasm/Skia。
- 只需要轻量静态折射时，参考 `tw-glass` 的 CSS/SVG 位移思路；它适合快速 A/B，但不能代替完整 fallback，也不要据此宣称 Safari/Firefox 已有真实折射。
- React 16.8–19 或 Next.js 需要快速验证现成 SVG 位移时，可评估并锁定 `simple-liquid-glass@4.1.0`。只用于 1–2 个紧凑功能 surface，保持文字在独立内容层；SSR 首帧先渲染 CSS fallback，再在客户端挂载位移层。若目标明确要求 Apple 风格边缘透镜，优先使用上面的 SDF 方案。
- 对 48–58px 高的横条或胶囊，从 `lens="shift"`、`angle={8}` 到 `angle={16}`、`scale={18}` 到 `scale={22}`、`quality="standard"`、`frost={0.07}`、`blur={1}`、`dispersion={10}`、`aberrationIntensity={0.05}` 起调；需要更弯曲的边缘时再试 `classic`。把位移绝对值限制在 surface 短边的约 40% 以内；不要把桌面大卡片的 scale 原样套到紧凑控件。
- `simple-liquid-glass@4.1.0` 的 `rim` lens 在宽而矮的 surface 上配合接近或超过组件高度的 scale 时，可能把边界重新采样到内部，形成固定横线、竖线或平行接缝。出现这种现象时先切换到 `shift` 或 `classic` 并降低 scale，不要用更重的 blur 掩盖。
- 不要给 SVG backdrop displacement 的外层 wrapper 添加 `filter: drop-shadow(...)`；它会创建新的 backdrop root，使组件边界被重新采样。阴影用 `box-shadow`，`isolation` 也只在浏览器验证不会改变采样时使用。
- 可在玻璃后方临时放一条与 surface 无关的细线或结构边缘验证折射，但交付前必须移除；滚动、缩放和切换背景后，任何仍固定在玻璃中心的线都视为滤镜缺陷。
- 只有独立概念验证才考虑 `liquidGL` 一类 WebGL + 页面快照方案。限制到单个固定浮层，验证持续 `requestAnimationFrame`、动态内容同步、CORS、交互穿透和销毁生命周期；不要把它作为聊天、表单或路由页面的默认材质。
- 保留可视 A/B 开关，并在浏览器中确认位移 surface 内实际存在 SVG filter 且计算后的 `backdrop-filter` 包含 `url(...)`；只看到 `blur(...)` 表示正在走 fallback。

## 可访问性要求

- 保持语义 HTML、标签、键盘顺序、focus trap、disabled 状态和触控目标，不让视觉封装破坏组件行为。
- 给键盘焦点使用不依赖透明度的实色 ring。
- 对动态背景按最差情况验证文字、图标、输入框边界和按钮状态的对比度。
- 同时支持明暗主题、`forced-colors`、减少透明度和减少动效；不要把实验性 media query 当作唯一 fallback。
- 在模态框和 sheet 中让遮罩与 glass panel 共同提供足够的前后景分离。
- 不用颜色、高光或玻璃深浅作为传达状态的唯一方式。

## 性能要求

- 限制实时 blur 的数量和像素面积。大面积固定 viewport blur、嵌套 blur 和滚动列表逐项 blur 都应视为高风险。
- 不持续动画 `backdrop-filter`、blur radius、复杂 shadow 或 displacement scale。优先动画合成友好的 transform 与 opacity。
- 不为每个 surface 添加 `will-change`；只在测量证明有益且动画短暂时使用。
- 避免让多个玻璃层彼此覆盖。能用一个共享外层 surface 表达的分组，不要拆成多个滤镜。
- 在目标移动设备上滚动、打开 modal、切换主题并观察掉帧、发热和闪烁；不要只看静态桌面截图。

## 常见失败与修正

- 看不到模糊：确认表面背景不是完全不透明，并确认背后存在可见细节。
- 内容也变模糊：把 `filter` 改为 `backdrop-filter`，或把视觉层与内容层分开。
- blur 越界：限制采样区域；Flutter 使用 clip，Web 检查 containing block、stacking context 与 portal。
- popup 被裁掉：移除交互容器上的无条件 overflow，拆出只负责圆角裁切的视觉层。
- 文字忽明忽暗：提高 tint 或使用 strong/opaque material，不要继续增加 blur。
- Safari 或旧设备只有透明色：保留 prefixed property、`@supports` 和实色 fallback，并按项目支持矩阵测试。
- 折射层出现固定中心线或平行接缝：确认它不是调试辅助线；移除采样层祖先的 `filter`、`isolation`、阴影或会建立 backdrop root 的装饰；让采样器成为空的最底视觉层，把 tint、rim、shadow 和内容放到其后的 sibling。仍有接缝时改用中心严格中性的 SDF 边缘位移图。
- 页面显得浑浊：减少玻璃层数量、减轻 shadow、统一色温并给重点内容使用更实的 surface。
- 看起来像普通 SaaS 毛玻璃而不像 Apple：先把内容卡移出玻璃层，再补齐边缘透镜、环境色反射、尺寸自适应和触点响应；不要只继续加大 blur。

## 验收清单

完成前逐项确认：

1. 业务内容、交互与响应式布局仍然正确。
2. light、dark、窄屏和宽屏都存在清晰的层级与对比。
3. blur 不支持、减少透明度、高对比模式下仍可完整使用。
4. 键盘 focus、ARIA、modal/portal 和 pointer events 没有被装饰层破坏。
5. 滚动和动画在目标设备上没有明显掉帧；没有无意义的嵌套或全屏 blur。
6. 没有仅为视觉效果新增不必要依赖；新依赖已经检查许可证和平台限制。
7. 已运行项目现有 lint、typecheck、unit/e2e 测试；能渲染页面时，再检查真实截图。
8. 最终说明修改了哪些文件、使用哪档材质、fallback 如何工作，以及完成了哪些验证。
9. 若目标是 Apple Liquid Glass，正文、列表、回答和数据卡没有被批量玻璃化；玻璃主要位于导航与控制层。
10. Liquid Glass 请求能看出边缘透镜、环境反射和交互响应，而不只是 blur + 白色透明填充；Web 成品已明确标注为近似实现。
11. SVG 位移层在窄屏、宽屏、滚动和缩放后都没有固定中心线、重复边界或平行采样接缝；调试参照线已经移除。

## 实现来源索引

仅在需要核对当前 API、兼容性或高级效果时查阅：

- Apple 设计原则：[Human Interface Guidelines — Materials](https://developer.apple.com/design/human-interface-guidelines/materials)
- Apple 光学、分层与交互说明：[WWDC25 — Meet Liquid Glass](https://developer.apple.com/videos/play/wwdc2025/219/)
- Apple SwiftUI 自定义实现：[Applying Liquid Glass to custom views](https://developer.apple.com/documentation/SwiftUI/Applying-Liquid-Glass-to-custom-views)
- Web 标准示例：[MDN backdrop-filter source](https://github.com/mdn/content/blob/main/files/en-us/web/css/reference/properties/backdrop-filter/index.md)
- Tailwind utilities：[tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss)
- 设计系统玻璃 utility：[daisyui glass.css](https://github.com/saadeghi/daisyui/blob/master/packages/daisyui/src/utilities/glass.css)
- Tailwind v4 SVG 折射参考：[assistant-ui tw-glass](https://github.com/assistant-ui/assistant-ui/tree/main/packages/tw-glass)
- React 19、SSR 与 shape-adaptive SVG 折射：[lucaperullo/simple-liquid-glass](https://github.com/lucaperullo/simple-liquid-glass)
- Compose/Skia SDF 镜片与色散参考：[Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass)
- React liquid 分层参考：[rdev/liquid-glass-react](https://github.com/rdev/liquid-glass-react)
- Astro/Tailwind 能力检测参考：[nikdelvin/liquid-glass](https://github.com/nikdelvin/liquid-glass)
- WebGL 页面快照实验：[naughtyduk/liquidGL](https://github.com/naughtyduk/liquidGL)
- WebKit SVG backdrop-filter 限制：[WebKit bug 245510](https://bugs.webkit.org/show_bug.cgi?id=245510)
- MUI 与 Chakra style props：[mui/material-ui](https://github.com/mui/material-ui)、[chakra-ui/chakra-ui](https://github.com/chakra-ui/chakra-ui)
- Vue/Nuxt 液态仿真：[aslanon/liquid-glass-vue](https://github.com/aslanon/liquid-glass-vue)
- React Native 原生 blur：[expo/expo packages/expo-blur](https://github.com/expo/expo/tree/main/packages/expo-blur)
- Flutter clip、group 与性能说明：[flutter/flutter BackdropFilter source](https://github.com/flutter/flutter/blob/master/packages/flutter/lib/src/widgets/basic.dart)
- Flutter 组件封装参考：[bharat-1809/glass_kit](https://github.com/bharat-1809/glass_kit)
- SwiftUI frosted 示例：[TheAppWizard/GlassmorphismSwiftUI](https://github.com/TheAppWizard/GlassmorphismSwiftUI)
- SwiftUI 26 liquid 示例：[mertozseven/LiquidGlassSwiftUI](https://github.com/mertozseven/LiquidGlassSwiftUI)
- Svelte/Web Component 液态仿真：[danilofiumi/liquid-glass-svelte](https://github.com/danilofiumi/liquid-glass-svelte)
- SwiftUI progressive blur shader：[joogps/Glur](https://github.com/joogps/Glur)

把这些仓库当作 API 与思路参考，不要复制其品牌、整页视觉或未经核对的实现细节。
