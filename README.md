# 暗哑的雏菊：未成年妇科之痛

[**在线阅读 · GitHub Pages**](https://sokachcarpediem.github.io/silent-daisies/)　｜　[**原版作品 · Readymag**](https://readymag.website/u717784593/5630176/)

一个多月里，洋洋每天晚上都带着同一个奶茶杯去厕所。杯子里装着什么？她为什么不敢让别人知道？

这篇交互式数据新闻从洋洋和小林的就医经历出发，结合人物访谈、少儿妇科门诊数据与手绘插画，讲述未成年女孩如何面对身体的不适、身边人的误解，以及走进诊室前的恐惧。

[![《暗哑的雏菊》手绘封面，点击进入交互报道](media/1-27.webp)](https://sokachcarpediem.github.io/silent-daisies/)

## 关于这个版本

原网站使用 Readymag 搭建。**新版网站使用 Codex GPT-6.3 Astra 完成**，保留了原作的报道文字、手绘插画、手写字体和主色板，重新设计了滚动叙事与数据可视化，并通过 GitHub Pages 发布。

- 原网站 <https://readymag.website/u717784593/5630176/>
- 新网站 <https://sokachcarpediem.github.io/silent-daisies/>

## 阅读与交互

在电脑上滚动鼠标，或在手机上向上滑动，即可推进故事。左上角的目录可以直接跳转到对应章节。

| 章节 | 内容 |
| --- | --- |
| [引子](https://sokachcarpediem.github.io/silent-daisies/#part1) | 跟随洋洋的日常，揭开奶茶杯里的秘密。 |
| [被忽视的“不可能”](https://sokachcarpediem.github.io/silent-daisies/#part2) | 通过环形图、柱状图和折线图，了解就诊类型、患者年龄分布和历年门诊人数。 |
| [污名织就的荆棘之网](https://sokachcarpediem.github.io/silent-daisies/#part3) | 走进小林的十年求医经历。采访短片默认静音，可在播放器中开启原声。 |
| [叩响诊室之门](https://sokachcarpediem.github.io/silent-daisies/#part4) | 随滚动认识检查器械，看病历从打印机里缓缓送出。 |
| [微光](https://sokachcarpediem.github.io/silent-daisies/#part5) | 了解少儿妇科的发展、女孩们的互助与高校健康教育项目。 |
| [制作团队与参考文献](https://sokachcarpediem.github.io/silent-daisies/#part6) | 查看团队分工及完整资料来源。 |

## 数据说明

门诊图表引用了 [Sun 等人对 97,252 名患者的医院回顾性研究](https://doi.org/10.1016/j.jpag.2022.01.002)。图表描述的是该院的就诊样本，不能据此推算全国未成年女孩的患病率。

“青铸未来”项目在原作正文中写为 402 所高校，原图分地区数据合计为 404 所。新版保留了两处原始数字，并在图注中标明差异。地区图中的“—”表示原图未列出数值。

## 本地运行

网站使用原生 HTML、CSS、JavaScript 和 SVG，无需安装前端依赖或执行构建。安装 Git 和 Python 3 后，在终端运行以下命令。

```bash
git clone https://github.com/SokachCarpediem/silent-daisies.git
cd silent-daisies
python3 -m http.server 8000 --bind 127.0.0.1
```

在浏览器中打开 <http://127.0.0.1:8000/>。按 `Ctrl+C` 停止本地服务。

## 项目结构

| 文件 | 用途 |
| --- | --- |
| `index.html` | 报道正文、章节结构和参考文献 |
| `main.css` | 手写字体、配色、响应式布局和动画 |
| `story.js` | 图表数据、滚动联动、视频播放和病历打印效果 |
| `media/` | 插画、字体、采访短片及封面 |
| `.nojekyll` | 让 GitHub Pages 直接发布静态文件 |

## 原作团队

| 分工 | 成员 |
| --- | --- |
| 采访 | 刘笑尘、于佩鑫、曾熙蕾 |
| 文案 | 曾熙蕾、于佩鑫 |
| 数据 | 单涵璋、刘笑尘 |
| 美工 | 朱安怡 |
| 网页搭建 | 单涵璋 |
| 指导老师 | 戴玉、刘萍 |

以上排名不分先后。
