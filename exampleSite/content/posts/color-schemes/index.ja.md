---
title: "サイトの配色を変更する"
date: 2026-12-22
summary: "12種類の配色をライトモードとダークモードで比較し、サイトの配色を設定します。"
series: ["Test"]
series_order: 4
---

配色の初期値は `default` です。例えば `nord` に変更するには、サイトの `config/_default/params.yaml` で次のように設定して再ビルドします。閲覧者は引き続きライト・ダークモードを切り替えられます。

```yaml
colorScheme: "nord"
```

## 配色一覧

見本の背景と文字はページの背景色と本文色です。右側の5色は左から順にメイン色、サブ色、アクセント色、補足テキスト色、本文色です。

| [`colorScheme`](https://github.com/k42um/hugo-narrow/blob/main/data/themes.yaml) | ライト | ダーク |
| --- | --- | --- |
| `default` | ![default ライト](schemes/default-light.png) | ![default ダーク](schemes/default-dark.png) |
| `claude` | ![claude ライト](schemes/claude-light.png) | ![claude ダーク](schemes/claude-dark.png) |
| `bumblebee` | ![bumblebee ライト](schemes/bumblebee-light.png) | ![bumblebee ダーク](schemes/bumblebee-dark.png) |
| `emerald` | ![emerald ライト](schemes/emerald-light.png) | ![emerald ダーク](schemes/emerald-dark.png) |
| `nord` | ![nord ライト](schemes/nord-light.png) | ![nord ダーク](schemes/nord-dark.png) |
| `sunset` | ![sunset ライト](schemes/sunset-light.png) | ![sunset ダーク](schemes/sunset-dark.png) |
| `abyss` | ![abyss ライト](schemes/abyss-light.png) | ![abyss ダーク](schemes/abyss-dark.png) |
| `dracula` | ![dracula ライト](schemes/dracula-light.png) | ![dracula ダーク](schemes/dracula-dark.png) |
| `amethyst` | ![amethyst ライト](schemes/amethyst-light.png) | ![amethyst ダーク](schemes/amethyst-dark.png) |
| `slate` | ![slate ライト](schemes/slate-light.png) | ![slate ダーク](schemes/slate-dark.png) |
| `x` | ![x ライト](schemes/x-light.png) | ![x ダーク](schemes/x-dark.png) |
| `minimal` | ![minimal ライト](schemes/minimal-light.png) | ![minimal ダーク](schemes/minimal-dark.png) |
