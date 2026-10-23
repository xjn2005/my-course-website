# 操作系统 Week 2/3 资料链接设计

## 目标

把三份新增实验文件链接到操作系统课程页面的对应周次，同时保持现有实分析页面及 `real-analysis-notes-01.pdf` 不变。

## 页面改动

在 `src/content/courses/OS-2026-fall.mdx` 的 `Schedule` 中维护按周排列的课程内容：

- Week 2 链接 `2024210214023 徐嘉宁.docx`。
- Week 3 链接 `2024210214023_徐嘉宁_实验一.docx` 和 `实验一：进程调度.zip`。

链接使用 `/static_files/<文件名>` 形式，沿用站点现有静态附件路径。`Materials` 区域保持不变。

## 范围边界

- 不修改 `src/content/courses/real-analysis-2026-fall.mdx`。
- 不修改或重命名 `public/static_files/real-analysis-notes-01.pdf`。
- 不重命名三份操作系统实验文件。

## 验证

运行站点测试与生产构建，确认 Markdown/MDX 能正确编译，且构建产物中包含三份附件及对应链接。
