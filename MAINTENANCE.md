# 维护学术主页

日常更新只需编辑 [学术资料](https://github.com/huoziqiang/huoziqiang.github.io/edit/main/_data/academic.json)，提交到 main。个人简介、动态和项目分别填写 zh、en 两种文字。bio 为任职简介，显示在网站与 GitHub 个人主页。education 和 details 分别为教育背景和博士论文说明，仅在网站展示。

## 增加论文

把一条新记录放在 publications 数组开头。复制现有记录最方便。请使用英文双引号，记录之间以英文逗号分隔，末条后不加逗号。

- id 是唯一的英文短名，已发布的 id 保持不变。key 是可选的 BibTeX 标识，默认使用 id。
- title、authors、journal、year 必填。每位作者按“姓, 名”填写。标题中可用花括号保护缩写的大小写。
- doi 只填编号。没有 DOI 时用 url 填写原文的完整网址。
- short、volume、pages、pdf、code、image、equal 均可省略。code 和 pdf 分别填对应论文的代码仓库和公开全文链接。页码范围使用两个短横线，image 填相对网站根目录的路径，equal 表示前几位作者共同一作。
- 论文原图存放在 assets/figures。image 填原图路径，figure 填图号、尺寸、双语说明和版权信息。缩略图保留原图比例，点击可放大并查看出处。
- 中英文网站、关联动态、个人主页及引用文件共用 _includes/selection.txt 的期刊筛选规则。
- news 是手工精选动态。日期用 YYYY-MM，paper 对应论文 id，project 对应项目 name，也可以直接用 url。方括号里的文字是链接。

## 其他栏目

- 网站按论文年份倒序分组，同一年按资料中的先后顺序展示。GitHub 个人主页使用资料中的前 5 条。
- 教育经历以本人确认的履历为准，院系见[学院教师名录](https://it.hebtu.edu.cn/a/shiziduiwu/jsml/index.html)。
- services 存放已确认的学术服务，数组为空时隐藏栏目和导航。每组填写 zh、en 两种职务名称，items 为会议或期刊记录的数组，每条填写 name，可附 years 和 url。

## 发布与检查

GitHub Pages 默认发布[英文主页](https://huoziqiang.github.io/)，右上角可切换到[中文主页](https://huoziqiang.github.io/zh/)。原有的 [/en/](https://huoziqiang.github.io/en/) 链接仍显示同一份英文内容。检查 [Pages 发布状态](https://github.com/huoziqiang/huoziqiang.github.io/actions) 后，可在[个人主页同步任务](https://github.com/huoziqiang/huoziqiang/actions/workflows/sync.yml)点击 Run workflow 手动更新，也可等待定时检查。

GitHub 个人主页展示前 5 篇论文，引用文件收录全部展示的论文。请将自定义内容放在 README 的 academic:start 和 academic:end 标记之外。若 GitHub 因仓库长期无活动停用定时任务，可在同步任务页点击 Enable workflow 重新启用。
