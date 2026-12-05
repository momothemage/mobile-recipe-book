# 家常菜谱（静态 HTML）

在手机上查阅菜谱的小工具：纯 HTML / CSS / JavaScript，无需安装依赖或构建。

## 如何打开

1. 用浏览器直接打开项目目录下的 `index.html`。
2. 若图片在 `file://` 协议下无法加载，可在项目目录启动本地静态服务，例如：
   ```bash
   cd "/Users/mauriceniu/code/menu/未命名"
   python3 -m http.server 8080
   ```
   然后在手机或电脑浏览器访问 `http://localhost:8080`。

## 功能

- 菜谱卡片列表，点击可看详情（图片、原料、做法）。
- 顶部搜索框：输入原料关键词，会匹配**任一原料名称包含该词**的菜。
- 常见原料快捷标签，点一下筛选，再点一次取消。

## 如何添加新菜

编辑 `recipes.js`，在 `window.INITIAL_RECIPES` 数组里追加一个对象（可与根目录 `菜单` 清单对照），例如：

```javascript
{
  id: "unique-id",           // 英文唯一标识
  name: "菜名",
  category: "家常菜",
  tags: ["下饭", "快手"],
  description: "一句话介绍",
  image: "images/你的图片.jpg",  // 或 .svg / .png
  ingredients: [
    { name: "原料名", amount: "用量" },
  ],
  steps: ["步骤一", "步骤二"],   // 可选，没有可省略或留空数组
},
```

`id` 不要与已有条目重复；`image` 路径相对于站点根目录（与 `index.html` 同级）。

## 如何替换配图

1. 把图片放进 `images/` 目录（建议横图，宽约 800px 以上）。
2. 在对应菜谱的 `image` 字段写上路径，如 `images/xiaochaorou.jpg`。
3. 当前示例使用的是手绘风格 SVG 占位图，可随时换成真实照片。

## 文件说明

| 文件 | 作用 |
|------|------|
| `index.html` | 页面结构 |
| `styles.css` | 移动端优先样式 |
| `recipes.js` | 菜谱数据（主要维护此文件） |
| `app.js` | 列表渲染、原料搜索、详情弹层 |
| `images/` | 菜品图片 |
| `菜单` | 你准备的菜名清单（可自行对照录入） |

后续你提供完整菜单后，只需按上面格式往 `RECIPES` 里批量添加即可。