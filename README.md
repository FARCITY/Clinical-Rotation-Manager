# Clinical-Rotation-Manager · 实习志愿分配模拟

调整各基地容量，按预先给定的唯一顺位依次匹配志愿，检查剩余名额和待协调名单。

Simulate rotation preferences using fixed priorities and site quotas.

![界面预览](preview.png)

## 开始使用

1. 下载本目录，保留文件相对位置，双击 index.html。
2. 使用内置样例或按 example.csv 表头导入 UTF-8 CSV。调整筛选后点击「应用」。
3. 导出结果并检查。请勿提交敏感信息或原始研究文件。

## 数据与方法

虚构学员与基地 · 模拟分配。

student_id 为学员代号，priority 为事先确定的唯一正整数顺位，小者优先。choice1 至 choice3 按喜好连续填写，名称须与名额一致。每人匹配第一个有剩余名额的基地。请确保顺位规则事先约定，输出仅供模拟与人工复核，不自动作出正式录取或分配决定。

## 验证

安装 Node.js 20 或更新版本后运行 `node test.cjs`。无需安装 npm 依赖。

## Quick start

Open index.html in a modern browser. Try the bundled example or import a UTF-8 CSV with the same columns. Use the export button to save results. No install is needed for the offline demo. Research and education only. Do not use identifiable records or make clinical decisions from these outputs.
