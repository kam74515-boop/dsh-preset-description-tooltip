# dsh-preset-description-tooltip

DeepSeek Harness 客户端插件：将新会话 Agent 预设菜单中的长说明隐藏到模式名称右侧的信息按钮中。

- 模式名称与说明按钮保持同一行。
- 鼠标悬浮信息按钮时显示完整说明浮层。
- 键盘聚焦菜单项时同样显示说明。
- 当前模式使用整行高亮，不再显示勾选图标。
- 不修改预设名称、ID、默认值或会话行为。

## 安装

```bash
npm install
npm run check
dsh plugin --profile web add /absolute/path/to/dsh-preset-description-tooltip
```

安装后重启 `dsh web`。
