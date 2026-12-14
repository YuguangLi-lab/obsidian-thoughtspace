# 更新记录

## 1.3.56

### 默认启用「松墨」外观

- 新安装和从旧版升级时默认开启松墨。可在 **设置 → ThoughtSpace Whiteboard → 界面** 关闭 **松墨外观**，恢复原来的样式。插件会保存关闭状态。
- 松墨沿用已有配色、强调色和字体。正文和固定参考中的引文使用相同的强调线。此次还调整了白板和脑图的工具栏，以及卡片库列表、表格与看板中的选中样式。
- 如果已启用外部 `ThoughtSpace-Pine` 片段，请在升级前到 **设置 → 外观 → CSS 代码片段** 关闭它。内置松墨无需额外安装。
- 可选附件 `ThoughtSpace-Pine.zip` 含示例库和 1.3.55 启用片段前后的桌面实机截图，可离线对照。偏好 CSS 片段或仍使用 1.3.55 时，可选用 `ThoughtSpace-Pine.css`。在 1.3.56 上使用片段前请先关闭内置松墨。
- 1.3.56 在 macOS 的独立 Obsidian 测试库验证了旧配置升级、开关记忆、明暗模式和窄窗口。尚未在 iPad、手机及第三方主题上实测。

### English

- Pine is on by default for new installations and upgrades from earlier versions. To restore the previous look, turn off **Pine appearance** in **Settings → ThoughtSpace Whiteboard → Interface**. ThoughtSpace saves this choice.
- Pine uses your existing palette, accent color, and fonts. Quotes in the manuscript and pinned references share the same accent line. Pine also restyles whiteboard and brain board toolbars and highlights selected cards across List, Table, and Kanban.
- If you already use the external `ThoughtSpace-Pine` snippet, turn it off in **Settings → Appearance → CSS snippets** before upgrading. Built-in Pine needs no extra installation.
- The optional `ThoughtSpace-Pine.zip` includes a sample vault and an offline comparison of desktop screenshots taken in ThoughtSpace 1.3.55 with the snippet on and off. Use `ThoughtSpace-Pine.css` if you prefer a snippet or still use 1.3.55. In 1.3.56, disable built-in Pine before enabling the snippet.
- Desktop checks in an isolated Obsidian vault on macOS covered upgrades, the saved appearance preference, light and dark modes, and narrow panes. Testing on iPad, phones and third-party themes is still pending.

## 1.3.55

### 交互稳定性修复与 60–120fps 高刷流畅度优化

- **全工作台中文/日文输入法（IME）组字保护**：为空间总览、独立脑图、白板全局搜索、阅读桌、媒体工作区时间轴、独立关系面板（关系筛选、标题树、连线目标、中心选择器）、整理白板预览查找、白板侧栏检索及收集页 `#标签` 输入框补齐 `compositionstart` / `compositionend` 与 `isComposing` 守卫，杜绝敲击未上屏拼音时提前重建列表、重读预览或误触提交。
- **拖拽、指针捕获与多窗口生命周期修复**：修复媒体工作区分隔条在系统手势或切窗丢失指针捕获（`lostpointercapture`）后保持拖拽状态的漏洞；修复卡片库看板与写作台在拖拽经过内部子元素时误清高亮（`dragleave` 冒泡）以及看板同状态泳道松手重复写盘的问题；修复收集页在独立弹出窗口（Popout Window）下使用全局定时器导致的跨窗口生命周期问题。
- **白板平移缩放与拖拽热路径零回流提速**：对 `applyBoardBackground` 增加背景键值记忆化缓存，平移/缩放帧不再重复改写根容器 CSS 变量触发全树样式重算；为平移帧引入按版本纪元缓存的连线拓扑快照并省去单选/空选数组排序；卡片拖拽仅在展开单选格式面板、原位编辑或激活控制条时才调度避让测量；为手写画布与独立脑图补齐 GPU 合成层提示（`will-change: transform`），并对音视频播放 `timeupdate` 实施差量 DOM 更新。白板数据格式保持第 3 版不变。

### English

- **Comprehensive CJK IME Composition Guards**: Added `compositionstart` / `compositionend` and `isComposing` guards across Space Hub, Brain Board, Board Search, Reading Desk, Media Workspace timeline search, Local Relations (neighbor, heading, target, and center pickers), Layout Planner preview search, Whiteboard sidebar/object filters, and Collection `#tag` inputs so raw IME syllables never trigger premature DOM rebuilds, Markdown reloads, or accidental submissions.
- **Pointer Capture, Drag-and-Drop & Popout Window Fixes**: Fixed a stuck-resize bug on the Media Workspace split divider by tracking `pointerId` and handling `lostpointercapture`; fixed premature drop-target unhighlighting when dragging across child elements in Card Library Kanban lanes and Writing Studio, and skipped redundant disk writes when dropping a card back onto its own status lane; bound Collection membership timers to the owning document window for popout safety.
- **60–120fps Pan, Zoom & Drag Smoothness**: Memoized `applyBoardBackground` to eliminate full-subtree style recalculations during camera pan/zoom frames; cached edge stamps across viewport-only camera frames; avoided synchronous `getBoundingClientRect` layout thrashing during card drags, layout preview panning, and media divider resizing; added `will-change: transform` compositor hints for handwriting and brain scenes; and diffed `timeupdate` DOM updates during media playback. Board format remains version 3.

## 1.3.54

### 全界面纸感视觉精修、对比度升级与启动减负

- **全工作台亮/暗双主题视觉精修**：统一白板画布、悬浮格式栏、左侧导航坞、卡片资料库、知识空间总览（Space Hub）、长文写作台、深度阅读台、灵感收集流与热力图、设置中心、智能排列工作台、音视频精读、纸张定制、白板深度检索、模板库、导图工作室与空间书签的层级秩序与留白节奏；移除多余的嵌套边框与单侧色条，统一为完整周界细环与克制短分割线。
- **六种卡片材质与画布可读性提升**：修复暗色模式下便签贴（`sticky`）底色与表格表头的对比度，柔化书摘笺（`paper`）双线框浓度，精修索引卡（`index`）书脊渐变与卡片内引文（`blockquote`）竖线；大幅提升画布连线标签（`>7:1`）与底栏摘要的明暗对比度，默认折叠与正文首行 H1 重复的卡片外壳标题，并新增悬停显现细微滚动条与长卡渐隐阅读遮罩。
- **全域 Retina 字号基线与双语支持**：将各面板过小的徽章、快捷键、刻度与元数据字号统一提升至清晰可读的高分屏基线（`≥11px–12px`），优化知识空间总览与深度阅读台中文标题断行；卡片库与设置面板补齐中英双语界面支持。
- **样式架构重构与冷启动减负**：抽取独立样式源并改为构建期单次编译与压缩，`styles.css` 体积从 `1.62 MB` 降至 `998 KB`（缩减 `38.5%`）；以 `624 B` 纯中性矢量 SVG 分形纸纹替代 `122 KB` 位图噪点，并将启动期工作台恢复与迁移改为非阻塞延迟执行。白板数据格式保持第 3 版不变。

### English

- **Comprehensive Editorial UI Polish (Light & Dark)**: Unified visual hierarchy, spacing, and quiet chrome across the Whiteboard Canvas, Floating Formatbar, Sidebar Dock, Card Library, Space Hub, Writing Studio, Reading Desk, Collection Feed & Activity Heatmap, Settings, Layout Planner, Media Study, Paper Settings, Board Search, Templates, Mindmap Studio, and Saved Views—eliminating nested card boxes and single-side accent stripes in favor of crisp perimeter rings and hairline dividers.
- **Six Card Styles & WCAG AA Contrast**: Improved dark-mode sticky-note and Markdown table-header contrast, softened paper-card double rules, refined index-card spines and editorial blockquotes, boosted canvas edge-label and status-dock legibility to WCAG AA+, and added automatic duplicate-H1 card title compaction, hover-reveal thin scrollbars, and overflow reading fades.
- **Retina Typography Floor & Bilingual UI**: Raised undersized badges, shortcut hints, scale labels, and metadata rows across all dialogs to a crisp high-DPI floor (`≥11px–12px`), improved CJK line-breaking in Space Hub and Reading Desk, and added English/Chinese UI localization for Card Library and Settings.
- **CSS Pipeline & Startup Performance**: Extracted modular base styles into a single-pass minified build (`styles.css` reduced by `38.5%` from `1.62 MB` to `998 KB`), replaced the `122 KB` bitmap grain with a `624 B` neutral SVG `<feTurbulence>` filter, and deferred startup workspace restoration off the critical load path. Board format remains version 3.

## 1.3.53

### 卡片库、白板与写作交互优化

- ThoughtSpace 左侧「卡片」页新增「打开卡片库」，Obsidian 左侧的 ThoughtSpace 图标菜单也将「卡片库」放在首项。
- 卡片库看板按状态分区纵向排列。拉宽窗口时，每个状态下会自动增加卡片列；缩窄时会减少列数。可拖动窗口右下角调整宽高。
- 卡片库勾选只更新状态变化的行，保留菜单、焦点和滚动位置。连续搜索时复用已准备的搜索文本，同一查询切换视图时复用筛选结果。
- 修复修改状态或分类后看板暂时显示旧值的问题：写入成功后立即显示已保存的结果，不必关闭重开；原有文件冲突保护保留。
- 卡片库索引最多并发读取 4 块白板，保持结果顺序并允许重试失败的读取。关闭或重新打开卡片库会停止旧扫描继续读取；查找其余白板时批量合并结果。
- 白板框选在同一次拖动中复用折叠分支的可见性，选区位置实时更新。卡片上的连线端口只在交互状态变化时刷新键盘可达性。
- 大白板缩略图合并绘制同样式的连线，减少首次打开时的 SVG 元素；移动或撤销后同步更新。
- 写作参考记住各份材料的阅读位置，固定或取消固定时保留已显示的正文，材料搜索等待输入法组字完成。写作大纲、材料库和分组摘要共用当次刷新所需的数据，减少重复复制。

### English

- Open Card Library at the top of ThoughtSpace's Cards tab or from the first item in the ThoughtSpace ribbon menu.
- Kanban stacks status sections vertically. Each section fits more card columns as the dialog widens and fewer as it narrows. Drag the bottom-right corner to resize the dialog.
- Selecting cards updates only the changed rows and preserves the menu, focus, and scroll position. Consecutive searches reuse prepared search text, and switching views can reuse results for the same query.
- Status and category changes now show the saved value while Obsidian's metadata index catches up, without reopening the library. Existing file-conflict protection remains in place.
- Card Library reads up to four boards at a time while preserving result order and allowing failed reads to be retried. Closing or reopening the library stops the previous scan from starting further reads. Searching the remaining boards merges their results in batches.
- Marquee selection reuses folded-branch visibility during a drag while updating the selection box live. Keyboard access to card connection ports is updated when the interaction state changes.
- Large board thumbnails draw connections of the same style together, reducing the number of SVG elements needed on open. Thumbnails update after moves and undo.
- Writing references remember the reading position for each source. Pinning and unpinning keep the displayed text in place, and material search waits for IME composition to finish. The outline, material list, and group summaries share data within each refresh to reduce copying.

## 1.3.52

### 白板和卡片库界面打磨

- 卡片库把搜索放在最前；筛选可以单项清除。点击标题打开源笔记，常用操作保持可见，其他操作收进行尾菜单。列表、表格和看板保留筛选与选择；表格横向滚动时固定标题列。首次使用提示改为紧凑弹窗。
- 白板工具面板减少了占用空间，分组显示展开箭头。搜索会显示折叠分组里的命令，清空搜索会恢复原来的折叠状态。
- 整理白板的前后预览共享同一视角，调整参数时保留当前对照视图。移动的对象更容易辨认，空预览会提示可选范围。
- 写作大纲改为紧凑行，低频操作集中到行尾。写作正文沿用 Obsidian 的正文字号，保留原有的 Markdown 编辑与预览方式。
- 延续 1.3.51 的暖白纸面和深色配色，白板格式保持第 3 版。

### English

- Card Library puts search first and makes active filters individually removable. Open the source from the title; one common action stays visible and the other actions move into a row menu. Filters and selection carry across list, table, and kanban. The table pins titles during horizontal scrolling, and the introductory dialog is smaller.
- The board tool palette takes up less canvas and shows disclosure arrows. Search reveals matching tools in collapsed groups, then restores the previous folds when cleared.
- Organize Board uses one camera for before and after and keeps the current comparison mode when options change. It highlights moved objects and helps users choose a scope when the preview is empty.
- The writing outline uses compact rows with secondary actions in a trailing menu. The manuscript follows Obsidian's text size and keeps native Markdown editing and preview.
- The warm paper and dark palette stay in place. The board format remains version 3.

## 1.3.51

### 暖白纸面与界面整理

- 默认纸色和界面底色统一为暖白 `#f8f5ef`。深色改为低饱和炭灰：面板 `#18191b`，页面 `#222326`，对话框浮层 `#323339`，浮层比页面更亮。旧的米黄底不再作为默认界面。
- 工具面板、整理白板、写作预览、卡片库、设置和导出对话框按同一套间距和层级整理。写作正文居中，行宽约 40rem。卡片库在列表、表格和看板之间切换时保留筛选和选中；表格选中画在单元格上，卡片自己的填色还在。
- 设置按区块排列，标签、说明、控件顺序一致。纸色写错和导出失败的提示跟在对应字段后面，并带圆圈感叹号。空的导出记录会说明下一步。
- 增加界面对比度、旧黄底色、对话框浮层和日历隔离的自动检查。
- 纸张纹理仍内嵌在 `styles.css`。日历隔离规则不变。白板格式仍是第 3 版。

### English

- Default paper and chrome use warm white `#f8f5ef`. The dark theme is a low-saturation charcoal: panel `#18191b`, page `#222326`, and dialog overlay `#323339`, with the overlay lighter than the page. The old yellow surfaces are no longer the default chrome.
- The tool panel, organize board, writing preview, card library, settings, and export dialogs share one spacing and hierarchy. Writing is centered at about 40rem. The library keeps filters and selection across list, table, and kanban. Table selection is painted on the cells, and a card keeps its own fill.
- Settings are grouped, with the label, the description, then the control. An invalid paper color and a failed export sit next to their fields, with a circled exclamation. An empty export history explains the next step.
- Automated checks cover contrast, the old yellow surfaces, the dialog overlay, and calendar isolation.
- The paper texture stays embedded in `styles.css`. Calendar isolation is unchanged. The board format stays version 3.

## 1.3.50

### 高亮保存、卡片库筛选与画面导出

- 高亮笔记写上白板失败时，未放上的笔记会移到回收站。回收站也失败时，卡片回到白板，并说明笔记仍留在哪个路径。已经放上的高亮，撤销只拿掉白板引用，不删除笔记。
- 分类属性写成数字或布尔值时，只要和选项文本一致就会被认出来。选项前后的空格也会被去掉。来源路径含有 `#`、`^`、`|`、`[`、`]` 时，引用改成代码片段，跳转仍用属性。
- 撤销或重做卡片和连线时保持当前镜头。只改过镜头的撤销仍会恢复那次镜头。锁定的卡片不再被上下层穿过。白板暂停写入时，删除不会清掉选区，跳到卡片也不会移动镜头。
- 卡片库先读排序后的前 200 块白板。还没读到的白板显示「引用位置未索引完」，可以用「查找其余白板」继续找。列表、表格和看板写出高亮的页码范围或音视频时间，跳转按钮写成「回到PDF 第 2–4 页」这样的句子。
- 分类筛选增加「未分类」。列表、表格和看板都能只看没有匹配分类的卡片。没有结果时提示「没有符合条件的未分类卡片。」
- 导出当前画面时，折叠的分支和分组画成白板上的短标题。连线沿用曲线、直线或折线，并带上箭头、虚线和标签。仍不包含图片、PDF 页面像素和手写笔迹，也不会上传。
- 纸张纹理仍内嵌在 `styles.css`。白板格式仍是第 3 版。

### English

- If placing a highlight note fails to save the board, the unplaced note is moved to the trash. If the trash also fails, the card returns to the board and the error names the path that remains. Undo of a highlight that did save removes only the board reference.
- A category stored as a number or boolean matches when its text is one of the options. Surrounding spaces are ignored. A source path containing `#`, `^`, `|`, `[`, or `]` is cited as a code span, and jump-back still uses the property.
- Undo and redo of a card or link keep the live camera. An undo that only changed the camera still restores that camera. A locked card is no longer swapped through when raising or lowering another card. On a paused board, delete keeps the selection and jumping to a card does not move the camera.
- The library still reads the first 200 boards in path order. Boards beyond that say 引用位置未索引完 until 查找其余白板 reads them. List, table, and kanban show a highlight's page range or media time, and the jump button is named for that place, such as 回到PDF 第 2–4 页.
- The category filter can show only 未分类 cards in the list, table, and kanban. An empty result says 没有符合条件的未分类卡片。
- Current-view export draws folded branches and groups as the short heading on the board. Links follow the curve, straight, or elbow route and include arrowheads, dashes, and labels. Images, PDF page pixels, and ink are still omitted, and the file is not uploaded.
- The paper texture stays embedded in `styles.css`. The board format stays version 3.

## 1.3.49

### 高亮笔记、定位、分类与本地导出

- PDF 选区和视频时间戳会写成一篇 Markdown 笔记，再作为卡片引用放到白板上。同一篇高亮可以出现在多块白板。白板不再只保存摘录正文。笔记属性里记下 PDF 路径和页码，或视频路径和时间。命令「回到高亮来源」打开那一页或那个时间。
- 卡片库列出这篇笔记出现在哪些白板。选择后会打开对应白板，并把那张卡片移进画面。
- 在状态、优先级和截止日期之外，增加一个分类属性 `thoughtspace_choice`。默认选项是主张、证据、问题。值写在笔记的 Properties 里，可以在卡片库里筛选和修改。
- 第一次打开时可以用「不再提示」关掉一段简短说明，介绍列表、表格和看板。原有教程仍在。
- 可以把当前画面导出为本地 PNG 或 PDF。文件只画出可见卡片的标题和连线，不包含图片、PDF 页面和手写笔迹，也不会上传。
- 纸张纹理仍内嵌在 `styles.css`。日历隔离规则不变。白板格式仍是第 3 版。

### English

- A PDF selection or video timestamp becomes a Markdown note and is placed on the board as a reference. The same highlight can appear on several boards. The board no longer keeps only the excerpt text. The note's Properties store the PDF path and page, or the video path and time. "回到高亮来源" opens that page or time.
- The card library lists the whiteboards that contain a note and opens the matching board with that card in view.
- One category property, `thoughtspace_choice`, sits beside status, priority, and due date. The default options are 主张, 证据, and 问题. The value is an Obsidian Property and can be filtered in the library.
- The first session can be dismissed. It explains list, table, and kanban without replacing the existing guides.
- The current view can be exported as a local PNG or PDF. The file draws titles and lines for visible cards. It does not include images, PDF pages, or handwriting, and it is not uploaded.
- The paper texture stays embedded in `styles.css`. Calendar isolation guards are unchanged. The board format stays version 3.

## 1.3.48

### 卡片库引用与属性视图

- 新建或放入白板的笔记卡片是库里的引用，不是正文副本。正文仍是普通 Markdown 笔记，Obsidian 搜索和链接继续可用。同一篇笔记可以出现在多块白板上；修改笔记后，各处预览读到的是同一篇。
- 旧白板不用迁移。原来的笔记卡片没有 `library` 标记，仍然是引用。新放入的笔记卡片会写上 `library: true`。白板版本仍是 3。文本框仍把文字保存在白板里。
- 命令：放置已有卡片、从白板移除引用（保留笔记）、打开源卡片、浏览卡片库。移除引用只拿掉白板上的位置，不删除笔记。
- 卡片库可以按类型、标签、白板和状态筛选，并在列表、表格、看板之间切换。状态、优先级和截止日期仍写在笔记的 Properties 里。看板里改状态会写回笔记。
- 侧栏白板树的缓存会算上已打开白板尚未落盘的内容版本。只改搜索词时仍复用上次的嵌套关系；白板上的引用变了，即使文件时间还没变，也会重新计算。
- 纸张纹理仍内嵌在 `styles.css`。默认纸色从米黄 `#f3e9d4` 改为暖白 `#f8f5ef`，纸纹还在，黄调去掉。已选「暖白纸」（原米黄纸预设）的白板会跟着变；牛皮纸、象牙白和自定义颜色不动。笔记预览里的日历任务块不受影响。

### English

- A note placed on a board is a library reference, not a copy of the body. The body stays a normal Markdown note, so Obsidian search and links keep working. The same note can sit on several boards, and editing it updates every placement.
- Old boards do not need a migration. Existing note cards omit `library` and remain references. Newly placed note cards set `library: true`. The board version stays 3. Text frames still store their writing on the board.
- Commands: place an existing card, remove the board reference without deleting the note, open the source card, and browse the card library. Removing a reference only removes that placement.
- The library filters by type, tag, whiteboard, and status, and switches among list, table, and kanban. Status, priority, and due date stay in the note's Properties. Changing a kanban status writes back to the note.
- The sidebar board graph stamp includes the unsaved content epoch of open boards. A search still reuses the last graph when only the query changed. An unsaved reference change rebuilds the graph before the file timestamp changes.
- The paper texture stays embedded in `styles.css`. The default paper pigment changes from yellow `#f3e9d4` to warm white `#f8f5ef`. The grain remains. Kraft, ivory, and custom colors stay as they are. Calendar task blocks inside note previews are unchanged.

## 1.3.47

### 平移和拖动更跟手

- 只有镜头在动、卡片内容和连线都没变时，画面只移动白板图层，不再逐张重绘卡片，也不再重走全部连线。缩放仍会按新的比例更新分组边缘的可点范围。
- 拖动卡片时用位移预览，松手后才写入最终位置。拖动过程中只更新碰到这些卡片的连线。吸附参考线和网格落点仍按同一套预览坐标计算。
- 手写时记住这一笔开始时的画布位置，窗口尺寸变化后再重新量。连线拖动在按下时记住画布位置，直到窗口尺寸变化。
- 侧栏搜索在白板文件没有变化时复用上一次的嵌套关系，只按关键字过滤。
- 输入时自动适应卡片高度的测量改为停顿约一秒后再做，减少边打字边重排。
- 白板图层使用 `will-change: transform`。纸张纹理仍内嵌在 `styles.css`。写在笔记预览里的日历任务块仍不受白板按钮样式影响；写作、手写、媒体等日历进不去的界面不再重复那条隔离规则。
- 白板文件格式不变。本地 10,339 项自动化测试通过。物理移动设备未实测。

### English

- When only the camera moves, the board layer moves and unchanged cards and connections are left alone. Zoom still updates the section edge hit size.
- Dragging a card previews with a transform and writes the final position on release. Only connections that touch the moving cards update during the drag. Guides and snap use that same preview.
- A handwriting stroke keeps the stage rectangle from its start and measures again after a resize. A connection drag keeps the stage rectangle from pointer-down until the stage resizes.
- Sidebar search reuses the last board graph when the files have not changed and filters that graph by the query.
- Auto-fit measurement waits about a second after typing pauses.
- The board layer uses `will-change: transform`. The paper texture stays embedded in `styles.css`. A calendar task block inside a note preview is still excluded from board button styles. Surfaces the calendar never enters no longer repeat that isolation guard.
- Board files are unchanged. Validated with 10,339 automated tests. Physical mobile devices were not tested.

## 1.3.46

### 无关的库变化不再重绘整张白板

- 创建、删除或重命名一个与当前白板无关的文件时，画布不再整板重绘。被卡片引用的文件、包含引用的文件夹，以及重命名前的旧路径仍会刷新画布。
- 侧栏按页面更新：资料库和任务跟随库变化；白板列表跟随白板文件和文件夹；大纲只在当前白板的引用变化时更新。
- 正在编辑标题的卡片用 `is-editing-card-title` 标记保留，平移时不再逐张查找标题输入框。
- 纸张纹理仍内嵌在 `styles.css` 中。白板文件格式不变。
- 本地 10,335 项自动化测试通过。物理移动设备未实测。

### English

- Creating, deleting, or renaming a file that the open board does not reference no longer repaints the canvas. Referenced files, folders that contain them, and a rename's previous path still refresh it.
- The sidebar updates by page: library and tasks follow vault changes, the board list follows board files and folders, and the outline follows references on the current board.
- A card that is editing its title keeps the `is-editing-card-title` marker, so panning no longer searches each card for the title field.
- The paper texture stays embedded in `styles.css`. Board files are unchanged.
- Validated with 10,335 automated tests. Physical mobile devices were not tested.

## 1.3.45

### 白板更跟手，保存不再被镜头打断

- 平移、缩放、适应画面和定位不再每次都写盘，也不会把保存状态闪成「保存中 / 已保存」。镜头在停下、关闭或切换白板时再写入；内容修改仍立即进入保存队列。
- 「保存中」大约延迟半秒才出现。很快完成的保存保持「已保存」，长时间写入仍会显示进行中。
- 启动时的标签扫描和白板搜索索引改为分批进行，不再在打开时一次扫完整库。文件夹改名或删除只更新相关白板的搜索镜像；内容没变时不再重写搜索文件。
- 视口外多保留一圈已打开的卡片，减轻平移时卡片和预览闪一下就消失的情况。
- 生产构建压缩 `main.js`。纸张纹理内嵌在 `styles.css` 中，深浅色卡片颜色改用主题变量。功能区合并为一个 ThoughtSpace 图标。
- 白板文件格式不变：`.thoughtspace` 与带 YAML 的 Markdown 白板、撤销重做、恢复草稿和保存所有权保持原样。
- 本地 10,334 项自动化测试通过。物理移动设备未实测。

### English

- Pan, zoom, fit and reveal no longer write the board on every camera change, and they no longer flash the saving indicator. The camera is saved when movement settles and when the board closes or switches. Content edits still enter the save queue immediately.
- The “saving” indicator waits about half a second. Fast saves stay on “saved”; longer writes still show progress.
- Startup tag scanning and board-search indexing run in batches. Folder rename and delete update only the affected search mirrors, and unchanged mirrors are not rewritten.
- Cards that have already been opened stay mounted a little outside the viewport, so panning is less likely to drop them and their previews.
- Production `main.js` is minified. The paper texture is embedded in `styles.css`, and named card colors follow light and dark theme variables. The ribbon is a single ThoughtSpace menu.
- Board files are unchanged: `.thoughtspace` boards, Markdown boards with YAML, undo/redo, recovery drafts and save ownership behave as before.
- Validated with 10,334 automated tests. Physical mobile devices were not tested.

## 1.3.44

### 右键创建 Mermaid 卡片

- 白板空白处右键菜单新增“在此添加 Mermaid 卡片”，位于表格入口下方；保存后卡片中心落在右键位置，兼容画布平移与缩放。
- 复用已有源码与原生预览编辑器，保留取消、保存重开、会话切换和禁写保护；不改变菜单风格、卡片格式及其他功能。
- 本地 10,329 项自动化测试通过；实际 Obsidian 1.15.0 隔离环境核验原生右键点击、创建与编辑取消、保存重开、深浅色及 380px 右侧栏。物理移动设备未实测。

### English

- Add “Add Mermaid card here” to the blank-canvas context menu after the table action. Save the card at the captured world position, including panned and zoomed canvases.
- Reuse the existing native source/preview editor, cancellation, persistence and owner guards without changing other menu actions or the stored text-node format.
- Validate with 10,329 automated tests and actual Obsidian 1.15.0 native-menu checks in an isolated vault, including light/dark appearance and a 380px right sidebar. Physical mobile devices remain untested.

## 1.3.43

### Mermaid 图表卡片与 Obsidian 1.15

- 新增“插入内容 → Mermaid 图表”，左侧编辑源码，右侧原生实时预览；保存创建或更新卡片，取消不写入草稿。
- 完整、独立的 Mermaid 文本代码块自动使用图表编辑器；混合 Markdown 继续使用原文本编辑器。图表仍按普通文本卡保存，不新增白板节点类型或迁移数据。
- 兼容 Obsidian 1.15 的 Pele 渲染，保留卡片移动、尺寸调整、连线、撤销重做；卡片展示层不接管图形自身的缩放操作。
- 语法错误保持可编辑并允许保存源码；异步预览、并发修改、锁定和关闭白板时保留写入与资源清理保护。
- 本地 10,323 项自动化测试通过。实际 Obsidian 1.15.0 隔离库完成 41 项功能检查及最终样式的 10 项窄侧栏检查。物理移动设备和系统输入法未验证。

### English

- Add Mermaid diagram cards with a source/preview editor and explicit save/cancel. Use native Obsidian Markdown rendering, including Pele in Obsidian 1.15.
- Keep diagrams as ordinary text nodes and preserve moving, resizing, connections and undo/redo. Mixed Markdown continues to use the existing text editor.
- Retain editable invalid source and guard asynchronous previews, stale saves, locked cards and owner navigation. Verify native rendering and interactions in an isolated Obsidian 1.15.0 vault, including narrow layouts.

## 1.3.42

### 六套界面配色与资料库优化

- 增加暖白纸张、中性白灰、北境蓝灰、柔雾紫灰、东京暮蓝、晴空雾蓝六套配色；支持跟随 Obsidian、浅色或深色，已有强调色、白板与收集背景保持各自设置。
- 优化资料库的鸟瞰、资料表和进度看板导航、卡片盒侧栏、搜索筛选及卡片留白；窄窗下按 Esc 优先关闭展开的筛选或卡片盒导航。
- 恢复资料库卡片拖到白板或正文：鸟瞰整卡与拖柄、资料表和看板标题均可作为拖动入口。拖动时暂时让出白板，接收成功后关闭资料库；取消或关闭来源后不再应用失效拖动。
- 保留看板内部状态拖动、正文插入确认与撤销，以及原有笔记引用、配置、白板和卡片数据。

### English

- Add six light/dark interface palettes with system-following or explicit appearance. Preserve existing accent choices, authored board colors and independent Collection backgrounds.
- Refine the library dialog's overview, table and progress-board navigation, collection sidebar, filters and card spacing. Escape closes an expanded inner navigation/filter panel first on narrow windows.
- Restore cancellable library-card dragging to boards and editors from overview cards/handles and table/kanban titles. Temporarily expose the board during dragging, close the library after successful delivery, and reject cancelled or stale drag sessions.
- Preserve internal kanban status moves, editor confirmation/undo, source-note references and existing settings and content.

## 1.3.41

### 资料库、视频学习与 PDF 摘录

- 新增资料库鸟瞰与动态卡片盒，组合目录、标签和原生 Properties 筛选；正文搜索按需开启并提示受限或部分结果。卡片盒保存规则，不复制、移动或删除原笔记。
- 完善视频学习工作区，在原生连续笔记和普通白板之间切换；支持暂停记录、画布内播放与截帧，库内截帧保留受控恢复检查点。在线视频继续遵循平台与来源限制。
- Markdown 资料卡可拖入原生编辑器或白板文章，以链接、嵌入、正文或标题加正文插入；支持整篇及可靠章节，取消和过期操作不写入，插入可撤销。
- 新增 PDF 彩色摘录与主题分支整理，保存页码、来源及可用的选区锚点，不改写 PDF。只有原文件身份和原页文字匹配时精确回跳；跨页、无文字层或失效锚点退回页码，不猜测位置或执行 OCR。
- 沿用现有纸质界面、白板背景和配置；原有笔记、媒体和 PDF 文件保持独立，升级时保留 data.json 及其他插件数据。

### English

- Add a library overview and dynamic card boxes with folder, tag and native Properties filters, plus opt-in bounded body search. Saved rules do not copy, move or delete source notes.
- Add a video study workspace with native continuous notes and freeform boards, pause-and-capture controls, in-canvas playback and local frame capture with controlled recovery checkpoints. Existing online-platform restrictions remain in force.
- Insert Markdown source cards into native editors or board articles as links, embeds, body text or title plus body. Whole-note and reliable heading scopes support cancellation, stale-operation guards and undo.
- Add colored PDF excerpts and branch placement with source-preserving page and selection anchors. Exact return requires matching file identity and page text; unsupported or stale anchors fall back to the requested page without OCR or fuzzy relocation.
- Preserve existing notes, media, PDF files, settings and authored board backgrounds. Keep data.json and all other plugin data when updating.

## 1.3.40

### 回顾、来源检查与安全恢复

- 收集记录可安排回顾日期，并筛选今日与逾期记录；只在明确安排时写入独立的原生 Properties，不回填旧笔记。
- 保存收集前提醒完全相同的正文或整段 URL，可打开已有记录、取消或明确继续保存，不自动合并或删除。
- 新的静态写作引用记录来源基线，可只读核对原文变化；旧引用不猜测版本，也不自动覆盖文章。
- 手写白板可导出透明或暖白背景 PNG，限制像素和内存，遇重名保留原文件，可编辑笔迹继续保留。
- 增加统一恢复中心，分别标记已确认检查点、易失内存和待核对材料，提供复制与原模块处理入口，不自动清理或回写。

### 输入、搜索与流畅性修复

- 合并尚未开始的普通收集草稿写入，在失焦、关闭与保存前确认最新输入，不合并投递事务。
- 收集搜索更新时保留旧结果并标明状态，防止过期搜索覆盖新结果及批量误操作。
- 写作材料搜索只更新局部列表；保存失败持续提示复制全文和重试，导出明确生成独立 Markdown 草稿。
- 统一输入框自动与手动高度；保持暖白纸质界面、收集侧栏与现有白板背景设置。
- 同次来源检查复用受限快照与摘要，减少重复读文件；恢复中心避免逐条重复扫描目录，损坏材料仍走原恢复流程。
- 修复较早的异步恢复读取覆盖新预览的问题，关闭、刷新和取消后不再应用旧响应。

### English

- Schedule explicit Collection review dates, filter due items, and show advisory exact-text/URL duplicate reminders without merging or deleting notes.
- Record baselines for new static writing references and compare sources read-only. Existing untracked references remain untracked and articles are never replaced automatically.
- Export handwriting as bounded transparent or warm-white PNG attachments while preserving editable ink and existing files.
- Add a unified recovery center distinguishing confirmed checkpoints, volatile memory and uncertain records, using the existing controlled recovery paths.
- Coalesce only unstarted ordinary draft writes, preserve search results while updating, retain writing editors during material searches, and keep save-failure recovery visible.
- Reuse bounded source snapshots within a check pass, avoid repeated recovery-directory scans, and discard stale recovery-preview responses. Preserve the Paper interface and existing data/settings.


## 1.3.39

### 暖白纸质界面与收集侧栏

- 统一为纸质界面，收集默认采用自然暖白底纸、轻微纸纹与清晰的输入卡片层次；已有界面风格配置迁移为纸质，白板自定义背景、纸色和对象内容继续保留各自设置。
- 精简收集页的标题、输入区和筛选布局，让记录更早进入首屏。输入区随内容调整，记录热力图可折叠，窄侧栏保持独立紧凑布局。
- 增加“在侧边栏打开收集”命令，可与当前笔记或白板并排使用；重复打开复用已有侧栏，完整页和侧栏共用记录并保留各自草稿。
- 在收集标题旁增加背景调色盘，复用白板的点阵、网格、纯色、纸张纹理及本地图片设置。收集背景独立保存、同步到完整页和侧栏；自定义颜色调整文字对比，图片文字区保留柔和底纸。
- 恢复普通白板左侧按内容高度显示、垂直居中的短浮动工具栏及原圆角与轻阴影，保留触控按钮、短窗滚动和键盘焦点保护。

### English

- Consolidate the plugin into the Paper interface. Collection defaults to warm-white paper with subtle grain and clear input surfaces. Existing style selections migrate to Paper while authored canvas backgrounds, pigments and object content retain their settings.
- Compact the Collection heading, composer and filters so records appear sooner. The composer adjusts to its content, the activity calendar remains collapsible, and narrow sidebars use a compact layout.
- Add “Open Collection in sidebar” alongside the full-page entry. Repeated opens reuse the sidebar; both views share records while retaining separate drafts.
- Add a background palette beside the Collection title, reusing the board's dots, grid, solid color, paper and local-image controls. Collection backgrounds persist independently and synchronize across both views, with readable text palettes and a reading scrim over images.
- Restore the ordinary board's short, vertically centered floating toolbar, original rounding and subtle shadow while retaining touch controls, short-pane scrolling and keyboard focus protection.

## 1.3.38

### 三套可切换的界面风格

- 在“设置 → ThoughtSpace Whiteboard → 界面”中选择纸张质感、暖色杂志或液态玻璃。选择保存后应用到已打开的插件界面，并在重新打开后保留；浅深色继续跟随 Obsidian。
- 纸张质感设为默认，沿用之前纸感界面的浅深色配色、实色面板与轻阴影。已有画布背景、自定义纸色、纹理和对象颜色保持各自设置。
- 保留暖色杂志界面，新增参考 macOS Liquid Glass 材质原则的液态玻璃。少量悬浮菜单和工具栏具有局部背景折射、交互高光和轻微按压形态变化，正文保持清晰的实色阅读层；网页实现不等同于 Apple 原生渲染。窄屏、低性能或不支持的平台，以及减少动态／透明度和高对比度设置下，自动使用静态退路。
- 统一插件工作区、收集、设置、弹窗与插件菜单的风格来源，支持独立窗口，偏好配置的导入、导出和分类重置也包含界面风格。
- 修复多个设置窗口同时保存失败后，失败的选择可能被后续保存重新应用的问题。

### English

- Choose Paper, Warm editorial or Liquid glass under Settings → ThoughtSpace Whiteboard → Interface. Saved choices apply to open plugin surfaces and persist after reopening; light and dark mode follow Obsidian.
- Paper is the default and restores the original light/dark paper palette, solid panels and subtle shadows. Canvas backgrounds, custom paper colors, textures and authored object colors retain their own settings.
- Retain Warm editorial and add Liquid glass inspired by macOS material principles. Selected floating menus and toolbars use local backdrop refraction, responsive highlights and subtle press transitions, while reading surfaces stay clear and solid. This web implementation is distinct from Apple's native renderer. Narrow screens, lower-capability or unsupported platforms, and reduced-motion/transparency or higher-contrast preferences use static fallbacks.
- Share the selected style across plugin workspaces, the collection, settings, dialogs, plugin menus and detached windows. Preference profiles and category resets include the interface style.
- Fix concurrent settings-window failures allowing a rejected choice to be reapplied by a later save.

## 1.3.37

### 暖色界面、收集整理与在线草稿恢复

- 统一导航、工作区、设置和弹窗的暖色杂志式界面，调整中文标题、正文层级、明暗主题、强调色和窄分栏布局；保留原生编辑器排版、自定义纸张及对象配色。
- 改善密集卡片的操作入口、短窗工具栏、写作和媒体编辑空间。卡片正文与操作区分开，菜单关闭、弹窗返焦及跨窗口快捷键继续核对当前输入归属。
- 修复密集卡片正文触摸被相邻端口误判为连线，以及搜索定位后焦点返回旧卡片的问题；改善空间总览索引问题文字的对比度。
- 卡片缩放时为独立阅读按钮保留连线端口间距；从导航打开的空间总览关闭时，恢复到原入口，短窗中则恢复到同一导航的可见工具入口。新导航或用户已转移焦点时停止返焦。
- 收集页支持组合筛选、显式启动的正文搜索、具名保存筛选、置顶与归档，以及按本地创建日期统计的活动日历。正文条件变化后需要重新确认扫描，不自动扩大读取范围。
- 增加任务筛选、引用和反向链接、按来源浏览附件，以及固定结果的逐条整理。统一“送往…”入口提供白板投递、创建笔记或追加到标题下的预览。
- 当前页批量整理和笔记沉淀保存逐条结果；失败或结果未知时保留原记录和核对材料。重开不自动继续写入；关闭或新导航停止尚未开始的操作，不撤销已经开始的写入。
- 独立在线视频工作区增加本机草稿暂存与恢复检查。中断的保存先核对原回执，已确认写入只清理暂存，避免恢复时重复建笔记；暂存不可用时保留当前内存内容，可在摘录框复制文字，有附图时导出截图，或重试暂存。跨重启恢复依赖已成功写入的本机暂存，不跨设备同步。
- 沿用 Obsidian 原生 Markdown、Properties 和多窗口保存保护；修复新标签来源返回及同名导出目标的链接定位。手写、基础手机／平板适配和独立 AI 白板 CLI 延续既有功能。

### English

- Apply a warm editorial interface across navigation, workspaces, settings and dialogs, with clearer Chinese reading hierarchy, light and dark themes, and compact-pane layouts. Native text, custom paper and object colors retain their own styling.
- Improve dense card actions, short-window controls, writing and media editing space, menu dismissal, dialog focus return and keyboard routing across windows.
- Fix body touches being redirected to adjacent connection ports and focus returning to the old card after search navigation. Improve contrast for index issue labels in Space Hub.
- Keep reading buttons clear of connection ports across card zoom changes. Closing a Navigator-launched Space Hub returns to its original control or the same dock's visible compact control, unless navigation or an explicit focus change has revoked that return.
- Extend the collection with combined filters, explicitly started body search, named filters, pinning, archiving and a local-date activity calendar. Task filters, backlinks, source attachments and item-by-item organization lead into a shared delivery workflow.
- Preview creation of a note or appending beneath a heading; retain explicit outcomes for note exports and current-page batches. Failed or uncertain operations preserve their source records and do not resume automatically after reopening. Closing a view does not undo writes already started.
- Add device-local checkpoints for the standalone online workspace. Interrupted saves check their original receipts before any further write; confirmed saves only retry checkpoint cleanup. Unavailable storage leaves recovery actions available for the current in-memory draft. Recovery across restarts requires a completed local checkpoint; checkpoints do not sync between devices.

## 1.3.37-beta.5

Local UI candidate in development; not a published release. Warm editorial materials now connect navigation, workspaces, settings and dialogs. Shared chrome rules are consolidated, while authored note typography, custom canvas paper, object geometry and native editing remain separately owned.

Touch targets and narrow-pane toolbars are being refined, including card actions and media controls. Prompt validation and retry feedback are accessible; closing a pending prompt prevents its late completion from restoring focus, without claiming to cancel a write that already started.

Full interface screenshots, keyboard/contrast checks, storage regressions and device-size simulations are tracked in the local QA. This entry does not assert completed acceptance, awards or physical iOS/Android/Pencil validation.

## 1.3.37-beta.4

- 本地候选：收集页重做为暖色杂志式阅读界面，保留深浅主题、强调色、密度及移动容器适配。
- 增加原生任务筛选与进度、引用/反向链接以及按来源浏览附件。
- 增加固定结果的逐条整理、统一“送往…”入口、新建或追加到标题下的笔记沉淀预览。
- 白板投递持久回执和明确另建，失败与未知结果保留原记录，重开不自动重放。
- 修复原生新标签自动聚焦导致来源返回入口缺失，以及同名导出目标使内部短链重新指向自身的问题。
- 本地验证记录另行保留。旧 beta.3 源码与交付保持封存。

## 1.3.37-beta.3

### 收集日历热力图（本地候选）

- 新增可收起的新增记录热力图，按本地创建日期汇总有效收集元数据，包含归档记录，独立于当前搜索和筛选；不扫描正文、不修改笔记。
- 点击日期联动当前日期筛选，保留其他条件；可单独清除日期。含正文条件等待手动开始，保存筛选继续沿用既有格式。
- 桌面提供年览，窄屏提供可触控的月历；沿用整体深浅主题和强调色，保留键盘操作、草稿及阅读状态。

仅本地开发与隔离验收，未发布或安装真实资料库。本地验证记录另行保留。

## 1.3.37-beta.2

### 收集保存筛选与显式批量整理（本地候选）

- 保存最多 20 组具名筛选，跨收集页和重开继续使用。含正文的已保存筛选应用后等待手动开始，条件变化取消本次扫描授权。保存的是条件，不是正文或结果缓存。
- 显式选择当前页最多 24 条记录，确认原笔记清单及目标白板／分组后，逐条投递、归档或恢复。筛选、翻页及新导航清空尚未提交的选择；已开始的写入核验完成后才停止后续记录。
- 每批使用独立日志，逐条区分已确认、已有引用或状态、未写入、结果待核对及未开始。首次失败即停止；重开的历史报告仅供核对，不自动续跑或重试，不批改标签。
- 复用原生笔记、属性编辑保护及目标白板保存流程。丢失写入响应时核对磁盘；冲突、损坏或未知结果保留原文件及恢复材料。收集自有勾选框遵循当前强调色，操作错误集中展示。

仅本地开发与隔离验收，没有公开发布或安装到真实资料库。本地验证记录另行保留。

## 1.3.37-beta.1

### 收集检索与记录整理（本地候选）

- 收集页统一使用标题、路径和原生标签查询；空格分隔词取交集，`#项目` 包含层级标签，`-#项目` 排除层级标签。日期、投递范围和仅置顶条件可以组合。
- 显式开启「包含正文」后按需检索收集笔记，显示纯文本命中片段、扫描进度和未完整读取数量；取消、输入法组合输入、新查询、文件变化和新导航不会让旧结果抢回界面。未开启正文或没有正文关键词时维持元数据查询。
- 每条记录可置顶、归档和恢复。状态使用原生布尔属性 `thoughtspace_pinned`、`thoughtspace_archived`；仅用户明确操作的笔记被修改。归档退出默认流，不移动或删除文件，不移除白板引用，也不随投递自动发生。
- 原生笔记编辑、草稿保存和白板双向定位继续复用既有入口；整理时核对原笔记身份、并发状态和原生待保存编辑，写入结果未知时停止自动重试。

本候选仅本地开发与隔离验收，未发布或安装到真实资料库。最终检查、截图及限制以本轮独立验收记录为准，不能沿用 1.3.36 的测试数字。交互参考 [Memos 检索与归档](https://usememos.com/docs/usage/search-archive)及[记录整理](https://usememos.com/docs/usage/memos)，在现有 Obsidian 原生数据模型上独立实现，未复制第三方代码或加入新依赖。

## 1.3.36

### 手写编辑、收集双向联动与全界面移动适配（2026-10-13）

- 将独立手写白板纳入正式版：保留笔／鼠标输入、整笔擦除、双指导航与可选手指书写，新增整笔套索选择、移动、复制、删除和一次事务的撤销重做。resize 保留未抬笔草稿与视角；取消、失焦、新导航及写入保护仍取消未提交输入。
- 手写可导出 SVG 附件到已有原生笔记并保留来源白板回链，保护附件／追加失败后的重试。SVG 是视觉副本，不提供可编辑笔迹回导。保存失败可只读对照磁盘、本地和已保存恢复版本，不自动合并或覆盖。
- 大笔迹按可见范围和帧分批显示，保留全部全精度源采样、整笔编辑、历史与导出；新的显示规划缓存有独立预算。超过采样预算拒绝新提交并保留原源文件，被拒的未提交草稿会清空；不声称桌面结果代表 Pencil 延迟。
- 新增脑图命名阅读位置、复制定位链接与返回原位置；逐张定位同源笔记在多个白板／分组中的具体引用实例。低缩放操作集中在画布外的选中栏，保留四向关系、正文、来源与菜单。
- 快速收集可选择已有白板／分组，保留创建身份和投递回执；布局整理可选择保留整个连接簇的内部几何，继续使用锁定、折叠、分组与撤销保护。
- 新增正文优先的收集页：原生 Markdown 记录、可选标签／已有附件／投递、稳定创建时间流、分页与可见正文读取。旧笔记收件箱和快速收集入口保留，不自动给旧笔记回填属性。
- 收集拥有独立会话草稿检查点和固定身份恢复；创建落盘但响应失败、重复提交、保存结果未知和投递失败分别处理，避免误建副本或覆盖原笔记。此机制不扩大其他内存草稿的跨进程恢复能力。
- 收集与普通白板、独立及嵌入脑图双向定位；保留筛选和会话内浏览位置，临时显露隐藏记录。改名重新核对，删除、同路径替换、新筛选、新导航和晚回调不能复活旧目标；侧栏与弹出窗口不接管另一窗口的输入。
- 统一普通白板、脑图、手写、收集、媒体、在线、写作、阅读、材料、PDF、设置与弹窗的浅深主题、强调色和舒适／紧凑密度。收紧常驻工具区，保留有名称的完整功能入口、键盘焦点、短屏滚动与触控目标。
- 手机／平板布局按容器、visualViewport 与安全区调整；普通卡片阅读与拖动分流，媒体和写作保留编辑器、播放器和草稿。在线能力不足时使用手动时间与浏览器来源入口。原生 Markdown／Properties、多窗口保存所有权和冲突保护继续生效。
- 保留已公开的独立一期 AI 白板 CLI、格式规范、自制示例和 CI 检查；Node 22 工具提供只读校验／检查与排他创建，不在插件内自动调用 AI，不新增 npm 或 MCP 发布。

正式本地检查通过 8,497 项 Node、23 项 Python；插件 lint 0 错误／179 警告，CLI lint 0／0。插件与 CLI 类型、构建、10 例双 parser 往返、3 次 CLI 创建、发行元数据和打包通过。正式隔离原生复核通过 11 组、4,091 项断言，留下 172 张截图并目检 5 张代表图；此前功能候选的 24 组／5,994 项断言／284 张截图单列保留，不重复累计。公开 CI 与发行下载另行核对，见[发行验证摘要](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.36/qa/RELEASE-1.3.36.md)。

真实 iOS／Android、Pencil、WKWebView／移动 WebView、系统移动输入法、真实软键盘、完整掌拒和设备性能未验。无 Node 探针仅覆盖模块执行与插件构造函数，不含 `onload`。性能观测来自隔离桌面合成样本，不作通用提速或硬件延迟保证。

1.3.36 brings handwriting editing and SVG export, read-only version comparison, saved brain reading positions, occurrence navigation, a durable collection workspace with board round trips, and responsive UI across the plugin. Native note identity, draft ownership and conflict protection remain in place. The stable source passes 8,497 Node tests, 23 Python tests and 11 native smoke groups; public CI and release downloads are checked separately. Physical mobile devices and system IME remain unverified.

操作见[手写指南](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.36/docs/HANDWRITING-IPAD.zh-CN.md)、[阅读与引用导航](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.36/docs/CONVENIENCE.zh-CN.md)、[收集页](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.36/docs/COLLECTION-WORKSPACE.zh-CN.md)、[界面说明](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.36/docs/UI-REFINEMENT.zh-CN.md)和[AI 工具](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.36/docs/AI-BOARD-GUIDE.zh-CN.md)。已公开 beta.1／beta.2 的历史记录保留如下；未发布开发阶段的功能统一记入本节。

## 1.3.36-beta.2

### 手机与平板适配（2026-10-11，预发布）

- Adapt plugin surfaces to phone, tablet and split containers with scoped viewport and safe-area handling.
- Separate card reading from touch dragging; support brain pinch navigation and 44px touch controls.
- Preserve handwriting drafts across viewport changes and add opt-in finger writing.
- Use compact media/online panels and retain composition and recovery drafts; mobile online notes use manual timing.
- Keep materials panes scrollable without scroll-anchor jumps, and retain a usable source-editor height when a short writing window cannot load live preview.
- Offer a complete read-only local board copy when both primary and recovery storage fail, retaining ink, camera and native Markdown content.
- Fix brain zoom below 20% and saved-camera drift on reopen; short brain controls scroll while preserving a usable stage. Media/online/writing actions retain 44px touch targets.
- 验证显示/保存/重开统一使用 15%–250% 缩放；1000 节点适应画布与短窗下限一致。稳定宿主尺寸避免原生标题栏或控制区重排偏移已保存镜头。
- 7178 automated tests and 23 Python release tests passed; final round2 desktop simulation passed 1031 assertions across four complete batches. Earlier dimension-matrix checks belong to the first build and are reported separately.
- Additional pre-publication iPad desktop simulation passed 407 assertions: all tablet orientations/splits, 100/500/1000-node ordinary/brain boards, keyboard occupation, finger/pen transitions and seven durable full-restart checkpoints.
- Physical iOS/Android/WKWebView, system keyboard/IME, Pencil pressure/latency, complete palm rejection and device performance remain unverified. Stable latest remains 1.3.35; this is an opt-in prerelease.

操作与恢复边界见 [移动适配说明](docs/MOBILE-ADAPTATION.zh-CN.md)，本轮 Studio 模拟证据见 [beta.2 验证说明](qa/RELEASE-1.3.36-beta.2.md)。

## 1.3.36-beta.1

### 手写白板候选记录（2026-10-10）

- 新建白板对话框增加独立“手写白板”，可保存为旧格式或 Markdown；创建成功才记住类型与格式，已有普通白板与脑图保持原样。
- 支持世界坐标笔迹、压力回退、整笔擦除、撤销重做与重开；鼠标可写画，笔输入与双指移动/缩放分别处理。取消、切换工具、失焦、缩放/尺寸变化或保存保护会清理未提交笔划。
- 笔迹预览按动画帧增量绘制，每笔抬笔后只提交一次；有限采样与文档预算会明确拒绝超限，原笔迹不会被静默截断。
- 双窗口在完成导航后同步镜头与笔迹坐标；鼠标或笔输入会聚焦画布，使 Escape 与撤销快捷键生效。原生属性返回白板会等待当前最新的磁盘读取，再恢复写入。
- 拆开顶层 Node 文件系统、路径、哈希与 Electron 依赖。移动端不能使用电脑外部文件或 Electron 在线播放器；仓库本地媒体保留原路径。
- **本次预发布采用隔离桌面原生测试与 pen/touch、移动 loader/尺寸模拟验收。真实 iPad、Apple Pencil、WKWebView 和原生 Properties 的实机行为未测，保留为已知范围，不要求等待实机再试用 beta。没有通用掌拒、Pencil 双击/悬停或 OCR 保证。**
- 手写文件使用扩展 v3 格式；1.3.35 及更早版本无法打开新手写类型。保留独立副本，暂不以旧版编辑；原生 Canvas 导出会拒绝丢失笔迹的操作。
- [手写白板使用、模拟范围与可选实机验证](docs/HANDWRITING-IPAD.zh-CN.md)。稳定最新版仍是 1.3.35；本 beta 仅供主动选择预发布的用户试用。

本地检查与性能边界见 [1.3.36-beta.1 验证说明](qa/RELEASE-1.3.36-beta.1.md)。

## 1.3.35

### 新建、原生属性往返与脑图常用操作（2026-10-09）

- Markdown 白板的原生属性往返使用一致的安全入口；脑图菜单补上原生属性与 Markdown 操作。交接仍检查当前文件、原生保存与其他窗口，取消或新导航不会绕过保存保护。
- 白板与脑图的仅查看、保存失败及冲突状态补充简短原因，并按实际状态提供定位原生页或打开恢复草稿的入口。不会自动关闭原生草稿、解除写保护或覆盖冲突原文件。
- 常用新建入口合并为“新建白板或脑图…”小弹窗，选择普通白板/脑图及旧格式/Markdown，成功创建并打开后记住选择。已有明确格式命令保留；模板可选择格式，已有白板不会自动迁移。
- 想法“整理成笔记”增加“保留想法并关联已有笔记”。保留原想法整对象、正文与全部旧关系，仅新增或复用目标笔记引用及双向关联；提交不读取或修改目标正文，正常笔记预览仍可读取正文。
- 增加可自行绑定快捷键的“继续上次白板”命令，使用已有最近访问记录，跳过已失效或无法打开的记录；没有有效记录时打开空间总览，不创建空白板。
- 增加独立脑图的添加父节点、子节点、左侧关联节点及右侧关联节点命令，复用现有创建弹窗，不分配默认热键。执行时核对活动脑图、锁定/仅查看状态、文本输入、IME 与正在进行的编辑。
- 节点菜单新增“关联已有笔记…”直达原生文件选择器，再确认左右双向关联，省去来源切换和再次打开选择器；取消不添加引用或关系。

操作及取消边界见 [Markdown 白板说明](docs/markdown-boards.zh-CN.md)，最终构建、原生验收与未覆盖范围见 [1.3.35 验证说明](qa/RELEASE-1.3.35.md)。未落盘的原生输入仍可能在强制退出时丢失；本轮不提供跨进程草稿恢复或普遍提速保证。

## 1.3.34

### 单文件 Markdown 白板、原生属性与保存恢复保护（2026-10-09）

- 新增普通 Markdown 白板与 Markdown 脑图白板入口：原生 YAML 属性、Markdown 正文与 ThoughtSpace 布局放在同一 `.md` 文件中。Properties、metadataCache、Search 与 Bases 使用真实原生属性；不构造私有属性编辑器，不全局接管普通 `.md` 的打开方式。
- 原 `.thoughtspace` 白板继续使用；新旧格式可明确另存为独立副本，保留原文件、节点/关系身份和材料引用，新副本使用新的 `spaceId`。停用插件后仍能阅读原生属性、正文及布局数据。
- 布局保存重新核对最新文件，只替换合法专用布局区，保持区外原文及未知字段。损坏 YAML/JSON、重复标记或未知版本拒绝覆盖；布局冲突保留原文件并尝试创建唯一恢复草稿，不自动合并全部冲突正文。
- 同文件原生页存在或关闭后仍在保存时，白板暂停布局写入。交接出现新输入、页面或文件变化时取消；更名取消回退使用当前有效文件路径，避免恢复已失效的旧路径。
- 来源更名等待记录仅保存操作身份与库内路径，可靠落盘后按序重放；已有失败记录或正在重放时的后续更名继续排队，保留 A→B→C 连续更名。插件重载通过同一工作区窗口的弱身份保持已观察原生编辑器的保存保护，等首存与后续保存排空后再更新引用。
- Native YAML Properties and Markdown content now share one file with the board layout. Ordinary Markdown keeps its native open behavior, and explicit copies retain legacy-board compatibility. Saving preserves text outside the owned layout region; handoff, queued renames and observed native-save ownership survive the tested cancellation, retry and plugin-reload cases.

验证：Node 22 全量 6,653 项自动回归、7 项 Python 发布检查通过，TypeScript 与构建通过，lint 0 错误、118 项既有警告。独立 Obsidian 1.14.4 合成库完成原生属性类型、Search/Bases、取消、撤销重做、晚存、插件重载、完整应用重开、双窗口、外部文件写入、恢复重名及强制退出对照。15 份分组报告共 800 项断言，包含环境和性能预算检查，不是 800 个独立业务功能。方法与边界见 [1.3.34 验证说明](qa/RELEASE-1.3.34.md)，用法见[单文件 Markdown 白板](docs/markdown-boards.zh-CN.md)。

恢复限制：已保存版本在本轮强制退出后恢复；尚未落盘的原生输入在暂停实际保存和自然保存前窗口中丢失，完全不加载候选的宿主对照相同。实际 File recovery 快照仅含保存基线，不含最新输入。弱身份桥不是跨进程草稿备份；宿主整篇晚存仍可能覆盖另一原生草稿或外部改动，插件不合并宿主全文。未验证真实 Obsidian Sync 账号、全部宿主版本/主题/插件组合，材料字节验证不等于离屏媒体播放验收。

性能限制：同样本 1000 总节点、6 实际挂载节点、5 渲染边；正式旧格式/候选旧格式/候选 Markdown 打开 p50 为 66.5/67.5/71.4 ms，保存为 21.8/21.2/24.5 ms。Markdown 有额外校验成本，不宣称通用提速、无缺陷或无内存泄漏。

Unsaved native input can be lost on forced termination before it reaches disk, also without this plugin. The observed recovery snapshot contained only the saved baseline. No general performance or bug-free guarantee is made.

## 1.3.33

### 脑图关系避障、动态材料清单与工作区界面一致性（2026-10-08）

- 修复脑图同端点多种关系被去重的问题，保留各关系的身份、类型和方向；父子与双向关联可同时显示，不改原始关系数据。
- 深层脑图采用连续子树排布和安全绕线，展开阅读框也纳入避障；保留节点与关系预算、分页、中心切换动画和折叠操作。无法安全显示的关系计入未显示关系提示。
- 不变图刷新复用关系扫描、布局投影和 SVG/阅读 DOM；图、原生引用、中心、层级、分页或展开状态变化时正确失效，卸载释放缓存。减少重复刷新工作，不宣称普遍 FPS 或输入延迟提升。
- 搜索新增动态材料清单，保存关键词、类型、分组、颜色、阅读状态及正文搜索开关。支持重命名、删除与撤销，重开按当前材料重新计算；PDF 与阅读桌共享阅读状态，不保存整篇正文或结果快照，失败保留输入供重试。
- 新增默认关闭的“精简重复卡片标题”：外壳名与正文首个 H1 相同时缩为来源行，关闭即可恢复；保留原生标题、Markdown、锚点与来源编辑入口，自定义标题、折叠和低缩放仍按原规则显示。
- 统一插件操作控件的选中、悬停、焦点与强调色，改善搜索清单、短窗资料库滚动、设置焦点、复用/关联操作及独立媒体菜单。媒体与在线工作区跟随外观偏好，更新时保留播放器和草稿；正文链接、任务框、原生编辑器/PDF 与用户节点配色保持原有归属。
- 保留八类内容的统一展开/折叠入口、层叠与隐藏控件命中修复，以及 260px 窄侧栏工具栏可达性。

- Brain boards preserve parallel relationship identities and route deeper links around nodes and expanded reading panes. Stable refreshes reuse cached scans, projections and DOM while changes invalidate them; this does not imply universal FPS or input-latency gains.
- Save dynamic material queries, including reading status and pending PDFs, with rename/delete/undo and current-result recomputation. Optional duplicate-title compression keeps native headings and source files intact. Plugin controls share consistent accent and keyboard focus across workspaces while preserving native content and custom colors. Eight content kinds and narrow-pane controls retain their expansion, stacking and hit-area fixes.

验证：Node 22 全量 6,331 项自动回归和 7 项 Python 发布脚本测试通过，TypeScript 与构建通过；lint 0 错误、118 项既有警告。已验收功能版本在独立 Obsidian 1.14.4 合成库分阶段完成鼠标键盘、撤销重做、取消、保存重开和失败重试；最后追加复用/关联、脑图创建改名、媒体专注与设置失败恢复 170/170 项检查。这些是分阶段检查，不是所有组合的穷举。发行准备只更新版本及文档，构建后的 JavaScript/CSS 与已验收功能版本逐字节相同。方法与边界见 [发行验证](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.33/qa/RELEASE-1.3.33.md)。

性能边界：100/500/1000 为总节点数，对照固定 7 可见节点、7 个节点 DOM 与 6 条关系路径；不表示同时渲染总数。缓存减少不变图的重复工作，但强制失效、RAF 和输入尾部没有一致改善；短时内存采样不能证明无泄漏。最后的局部弹窗配色修改未重新测量图性能。

范围：脑图分页条移入独立状态行的方案未实施，浮层遮挡仍可能出现。外部在线视频站点、账号及真实网络播放未验证；独立 Calendar 插件未安装，仅检查缺失集成提示。PDF 不新增全文索引或 OCR。

## 1.3.32

### 普通白板操作层次与脑图边框配色（2026-10-08）

- 收紧插入菜单，保留笔记、图片、PDF、视频、音频、网页、表格与结构入口；用途提示可通过悬停查看。卡片样式采用更小的图示和名称，六种外观仍可直接选择，正文排版与 Obsidian 字体保持原样。
- 多选使用共享操作栏，单卡操作在悬停或键盘聚焦时显示，折叠对象保留直接展开入口。去除重复计数，窄窗格式参数横向可达，卡片样式按面板宽度换行，样式复制/粘贴并入首行，减少正文被工具栏遮挡。
- 修复选中卡片后隐藏编辑按钮仍占定位宽度的问题；聚焦编辑按钮时保留其空间，失焦后恢复紧凑位置。避让同时比较横向与纵向空位，避免阅读操作条远离所属卡片。隐藏的多选操作条跳过不必要的邻近对象扫描，实际悬停/聚焦后仍计算避让。
- 修复长内容内联编辑时，焦点移到工具栏或重新悬停导致草稿尺寸退回原尺寸的问题；保留当前编辑节点的临时几何，其他节点仍正常同步，保存前不回写源尺寸。
- 脑图新增独立节点边框颜色，覆盖节点与展开阅读框；顶栏可直接进入配色，并在弹窗查看节点、文字、边框和连线的即时示例。保留按板保存、跟随主题、取消还原、恢复默认、撤销/重做和切板保护。
- Compact ordinary-board insertion and appearance controls retain all existing actions and native typography. Batch selections use the shared toolbar, while hover/focus keeps local actions accessible. Brain boards gain independent border colors and a direct live-preview color dialog without rebuilding their graph or camera.

验证范围与多轮原生截图见 [本轮检查报告](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.32/qa/ORDINARY-WHITEBOARD-1.3.32.md)。

## 1.3.31

### 脑图性能、界面与每板配色（2026-10-07）

- 拖动与滚轮每帧合并相机呈现，将缩放变量限定在实际控件；动画先读取位置再启动，未变标题和图标保留 DOM。原节点预算、分页、关系方向与 480 ms 导航动画保持。
- 精简顶栏和底栏，改善长中文标题、节点与连线层级、四向提示、创建/重命名字段及弹窗间距；显式适应画布为底栏与分页留白。
- 每张脑图可独立设置背景、节点底色、文字、连线。入口：**脑图设置 → 背景与配色 → 脑图配色…**，或底栏 **白板背景 → 脑图配色…**。留空跟随主题，取消/Escape 还原，确认与恢复默认支持保存、撤销/重做和重开。
- 预览按帧更新颜色，不重建节点、布局或索引；并发修改、切板与保存失败保留可见反馈。重置只处理四项配色，保留纸张/图片背景参数；低对比选择给建议而不替换用户颜色。
- Brain boards gain board-local colors, clearer long titles and dialogs, and less repeated style/DOM work. Existing compact menus, rename, new boards and 1–5 parent/child and association hops remain available.

验收、可复现自制样本与性能边界见 [本轮验证报告](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.31/qa/BRAIN-PERFORMANCE-COLORS.md)。千节点测试使用分页投影，初始挂载 48、几何可见 38 个节点；不表示同时显示千节点。配色交错复验未稳定重现首次升高，但保留小样式成本和尾部波动。历史内存增长、illegal access 和深层关系交叉未解决，第三方主题、低端设备和长期运行未测。

## 1.3.30

### 独立脑图白板、精简菜单与关联层级（2026-10-05）

- 新建入口支持普通白板和独立脑图白板。脑图默认创建想法节点，不产生 Markdown；后续整理成笔记保留正文、节点标识和原关系。
- 知识脑图保持上父下子、左右关联，小端口和底栏。节点右键首层最多 8 项，次要操作收进“新建节点”“关系与固定”“文件操作”，原生和其他插件的文件操作仍可访问。
- 增加想法重命名及来源笔记/白板的原生文件重命名；新建白板复用 .thoughtspace 格式，支持普通/脑图类型和四个关系方向。取消、重名、失败重试均保留可见反馈。
- 1–5 层同时覆盖父子分支和左右关联的后续关系，以中心为 0 跳、最短关系跳数展开，环路/共享节点去重并保留原关系类型与方向。
- 大图采用固定预算：每批展开最多 48 个节点，含父级/同级上下文最多 72 个节点、128 条可见关系；分页和搜索继续访问其余对象。修复长关系状态文字遮挡底栏分页按钮。
- Brain boards keep native note and child-board sources, editable ideas, bounded relation depth, undo/redo and save recovery. Compact node menus retain inherited Obsidian/plugin actions in submenus.

验证与范围见 [脑图菜单和关系层级验收](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.36/qa/BRAIN-MENU-RELATIONS.md)。本次提交从公开 1.3.29 重建所需脑图基线，排除材料库、段落卡片创建界面等无关未提交功能；重建构建单独验收。

## 1.3.29

### 统一紧凑尺度、小地图避让与 PDF / PDF++ 引用桥接（2026-10-02）

- 材料、写作与媒体工作区共用舒适/紧凑间距，切换时保留编辑器、播放器和草稿。正文排版、纸张设置、格式工具栏及媒体记录密度仍可独立设置。
- 小地图在拖动或编辑确实与它重叠时临时避让，同次操作保持状态以减少闪烁；结束或取消后恢复。保留手动隐藏和临时展开，适应全部/聚焦选区考虑实际占用面积，不增加空闲时的全节点扫描。
- 白板操作新增“粘贴 PDF / PDF++ 引用”：手动确认后创建可编辑卡片，保留原始复制文本、来源上下文与完整定位参数。支持 wiki/Markdown 链接、选段、高亮/评论批注和矩形嵌入；同名文件需消歧，缺失来源和非法定位会阻止导入。相同原文重复导入定位已有卡片，一步撤销/重做。
- 使用 Obsidian 公共接口回源；未启用 PDF++ 时仍可仅打开 PDF 页，不调用 PDF++ 内部 API，不修改 PDF 或来源笔记。原始文本是快照，不创建自动反向链接。
- 原生联动测试中修复不同复制语法被误去重、PDF 改名后正文裁剪链接未更新，以及动态裁剪卡片遮住来源按钮的问题；保留原始快照及代码/注释中的字面链接。
- Shared compact spacing now covers materials, writing and media without rebuilding editors or players. The minimap temporarily avoids active interactions. Explicit PDF/PDF++ quote import preserves original provenance and precise links, with duplicate protection, undo/redo, rename-safe embeds and a native page fallback.

验证：4,598 项自动回归、7 项发布脚本测试通过；lint 0 错误、118 条既有警告，TypeScript 与构建通过。独立 Obsidian 1.13.7 测试库完成 24 项密度/避让检查，以及官方 PDF++ 0.40.31 启用/禁用的 24 项联动检查；后者 297 个 PDF/Markdown 文件在测试操作期间保持 SHA-256 一致。详见 [紧凑与避让验收](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.36/qa/DENSITY-MINIMAP-PDF-QUOTE.md) 和 [PDF++ 原生验收](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.36/qa/PDF-PLUS-INTEGRATION.md)。

限制：矩形定位/裁剪已验证，未覆盖 PDF++ 矩形拖拽复制手势；复杂字体、多栏/旋转 PDF、扫描 OCR、移动端和所有第三方主题未验证。不宣称本轮提升大白板保存性能。此前媒体本机暂存及恢复边界继续适用。仅更新独立发布分支，不合并 main，不安装到实际资料库。

## 1.3.28

### 写作选段引用、正文目录与编排保护（2026-10-01）

- 固定参考支持选段静态引用、已有唯一标题/块的动态嵌入和仅来源链接；静态引文保留来源行号。相对链接按草稿目录解析，文本卡片按字面引用并回到白板原节点；不修改来源、不自动创建锚点。
- 正文目录支持真实 ATX 和单行 Setext 标题、重复标题的精确定位、本节字词估计与完成状态。不变章节重排保留状态，内容或标题变化后重置；完全相同章节数量变化时保守清除相关标记。
- 编排变化只提示，不自动覆盖改写后的正文。显式重建先备份；备份失败、正文或编排并发变化时拒绝覆盖。旧稿缺少基线时明确说明未知状态。
- 修复并发打开选段窗口可能叠加、多行下划线段落被误识别为标题，以及重复插入、非末尾插入或异步编排变化可能误清除未同步提示的问题。保留来源变化检查、输入法组字保护、原生撤销重做和源码编辑后备。
- Writing now supports source-safe excerpt citations, existing-anchor embeds, a manuscript heading directory with section progress, and non-destructive outline-change notices. Rebuilding remains explicit and requires a successful backup; no automatic merge or source mutation is introduced.

验证和限制见 [写作验收](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.36/qa/WRITING-ROUND1.md)。仅在独立桌面测试库验证；未覆盖移动端、所有主题、物理中文输入法候选窗、断电或多进程同库。写作持久化仍使用现有白板保存机制；目录不展开嵌入来源的内部标题，编排提示不自动追踪来源笔记全文变化。保留此前媒体本机暂存及恢复的既有边界。

## 1.3.27

### 媒体摘录一致性、白板交互与小地图复用（2026-10-01）

- 白板播放器的文字/截图摘录与独立播放器送入的笔记引用共用时间戳、来源与截图层级；保留原 Markdown、图片和引用关系。
- 两种摘录的时间戳优先定位来源匹配的白板播放器；旧链接可复用已打开的来源白板。多个匹配按明确节点或摘录连线关系判定，无法确定或没有匹配时复用/打开独立播放器，不自动新增白板播放器。保留精确小数时间、延迟加载、既有暂停策略与未保存草稿保护。
- 搜索关闭重开保留关键词、筛选、正文搜索开关与选中结果，按白板会话隔离；等待全文索引时也能恢复选择。
- 低缩放下普通连线起点保持至少 30 屏幕像素热区。拖动新增横向/纵向等间距提示与吸附，继续优先原有边缘/中心对齐，并保留轴锁定、Alt 绕过和撤销重做。
- 普通连线拖空白仍直接写文本；Alt/Option 松手或聚焦起点后 Shift+F10 可选择文本、表格、已有 Markdown/PDF 引用。菜单及文件选择取消不留节点，重复确认不重复创建。
- 小地图在结构与样式不变时复用 SVG、只更新变化几何；不删减保存校验、完整历史、冲突保护或原子写入。合成 10k 节点交替对照中，小地图阶段 p50 354.6 → 5.5 ms，整次保存 p50 2378.3 → 2170.0 ms；p95 未改善，1k 未观察到端到端收益，**不宣称所有规模或尾延迟提速**。
- Media cards share timestamp/source presentation and source-aware board-first playback routing. Search state stays within its board session. Connection ports remain usable at low zoom; equal-gap guides and optional connected-content choices retain existing shortcuts. Minimap geometry reuse reduces repeated SVG work without weakening persistence safeguards.

验证、原生交互范围及已知限制见 [1.3.27 验收](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.36/qa/RELEASE-1.3.27.md)；完整性能方法、样本数和不利结果见 [保存实验](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.36/qa/experience-performance.md)。仅在独立测试库验证；未覆盖移动端、所有第三方主题或线上平台实际网络播放。旧版装饰文本兼容边界与本机媒体暂存边界继续适用。

## 1.3.26

### 外置折叠控件、阅读层级与文本卡片类型（2026-10-01）

- PDF、音视频、网页、子白板和分组的内容折叠入口统一到卡片外侧，选中、悬停及键盘聚焦时避让附近已挂载对象；保留独立的子节点折叠行为。修复折叠后 DOM 排序导致的按钮键盘焦点丢失。
- 固定尺寸阅读卡片收紧段落与次要信息间距。媒体引用将时间戳和来源整理为紧凑信息行，截图保持原比例，继续引用原笔记并支持回看；不复制第二份笔记、不改变卡片位置或原文。
- 文本框可在顶部“卡片”中选择透明、实色、彩色顶栏、双线纸笺、索引卡和便签卡。切换仍保留文本身份、自定义格式、位置尺寸、连线、子节点及折叠状态；支持撤销重做、混选锁定、保存重开，并保留原生和源码编辑器中的草稿与选区。
- 修复鼠标保存媒体摘录失败后，具体的草稿保留／来源变化提示被通用错误覆盖的问题；与快捷键入口保持一致，原 ID 和文字、截图、时间继续保留用于重试。
- Text boxes now share six card surfaces with note cards. Reading and media references have clearer, denser hierarchy. External content-fold controls avoid nearby objects and retain keyboard focus, while connected-child folding remains independent.

**降级兼容：** 文本的四种装饰样式需要 1.3.26 或更新版本。1.3.25 会明确报错并拒绝打开含这些样式的白板；实际验证文件不会被覆盖。降级前请在新版中将相关文本切回透明或实色并保存，保留备份。Decorative text styles require 1.3.26+. Before downgrading, switch them to Transparent or Solid and save in the newer version.

验证与范围见 [本轮验收](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.36/qa/RELEASE-1.3.26.md)、[阅读与文本样式](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.36/qa/READING-MEDIA.md) 和 [折叠控件](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.36/qa/FOLD-CONTROLS.md)。未更改真实库，未宣称移动端、任意第三方主题或大白板性能提升；媒体回看验证实际链接的插件处理器，不调用系统级 URL。

## 1.3.25

### 媒体草稿恢复、同源白板引用与紧凑操作栏（2026-09-30）

- 本地媒体工作区将未保存文字、PNG 截图、来源身份及时间点独立暂存到本机 IndexedDB。插件重载或 Obsidian 重启后，明确选择恢复或丢弃；不会自动写入正式笔记。来源变化保留只读草稿，保存失败可重试，重复恢复与清理失败后的重试保留同一摘录 ID。
- 媒体左侧保持播放器，右上记录、右下时间轴；记录区默认 40% 高度，支持拖动与方向键调整。收紧留白和保存栏，将待恢复提示移入来源顶栏；窄窗切换不重建播放器或草稿编辑器。
- 已保存媒体摘录发送到白板时使用原 Markdown 块引用，包含截图和回播时间。重复加入复用引用节点，原笔记更新后白板刷新；没有稳定块锚点的旧摘录提示打开原笔记，不静默复制内容。
- 白板顶部格式参数默认收起，点击分类展开，再次点击或 Esc 收起并保留键盘焦点；选中对象的编辑入口集中到顶部。减轻媒体引用内层边框和底色，区分悬停、选中与编辑状态，保留自定义边框、表格和 Obsidian 主题配色。
- Local media drafts now survive plugin/app restarts through device-local staging with explicit recovery/discard. Formal notes still require Save. Saved excerpts use live Markdown block references on boards. Media layout is more compact; board formatting values open on demand with keyboard support.

验证：4,458 项自动回归通过；原生 Obsidian 1.13.7 临时库验证完整进程重启后的文字/PNG/来源/时间/ID、失败重试、重复操作、同源引用更新及宽窄深浅色布局。lint 无错误（118 项既有警告），TypeScript 与构建通过。详细范围见 [本地验收](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.36/qa/media-draft-recovery.md) 和 [白板界面验收](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.36/qa/board-polish-release.md)。

边界：暂存仅本机，不同步、不替代备份；突然终止可能损失最后 350 ms 输入或未完成写入。未验证断电、多进程同库、移动端及存储配额耗尽；本轮不扩展在线视频草稿恢复。媒体回源验证实际 URL 的插件处理器，未发送系统级 URL。1.3.24 原版性能数据为合成库基线，不代表本版性能优化，详见 [性能报告](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.36/qa/performance-results.md)。

## 1.3.24

### 恢复主题配色，保留编辑修复（2026-09-30，替换版）

本安装包替换此前发布的 1.3.24，恢复 1.3.23 的界面观感。**已经安装原 1.3.24 的用户需重新下载安装本包，同版本不会自动提示更新。**

- 恢复跟随 Obsidian 主题的配色、左侧居中工具栏、顶部紧凑格式栏和底部居中视图操作；移除强制覆盖主题的米黄、灰绿色背景。纸张纹理、自定义背景与六种卡片样式仍可单独选择。
- 左侧材料导航统一使用紧凑的横向分类栏，卡片、白板、任务和大纲在搜索框上方排列，列表使用完整宽度；保留整理白板与分组预览入口。
- 保留 1.3.24 的编辑、保存、同步与操作修复：Shift 多选拖动、连线拖回来源处理、Ctrl / Command + Enter 保存、原生笔记保存等待、共享会话与外部视口同步、异步图床和摘录来源校验、折叠文本转笔记、中键拖动误粘贴保护。
- 修复顶部格式栏高度变化后侧边工具栏位置未更新，导致窄窗口卡片“编辑”按钮被挡住的问题。
- 保留悬浮按钮命中区、纸笺锁定标记、工具栏键盘导航及滚动改进；短窗口菜单完整滚动，格式栏与工具按钮保持可访问。

- This replacement **1.3.24** restores the 1.3.23 layout and Obsidian theme colors, removing the forced warm/green palette. Existing 1.3.24 users must download and reinstall this replacement because the version number is unchanged.
- Retains the editing, saving, synchronization, selection, connection, hover, keyboard-navigation and short-pane accessibility fixes from 1.3.24. Optional paper backgrounds and card styles remain available.

验证：4,437 项回归测试、7 项 Python 发布脚本测试、914 项 Chromium 交互与布局检查、101 项 Obsidian 原生检查通过；构建通过，lint 无错误（118 项既有警告）。详见 [UI 恢复与回归检查](https://github.com/YuguangLi-lab/obsidian-thoughtspace/blob/1.3.24/qa/ui-restoration.md)。

## 1.3.23

- 设置页重排为界面、卡片与笔记、白板、鼠标与键盘、阅读、文件与归档、图片与图床、偏好配置八个分类；增加跨分类搜索和需确认的分类恢复默认，窄窗保持控件可访问。
- 设置页及纸张、背景图片弹窗支持跟随 Obsidian、简体中文和 English；本次仅覆盖设置，不改变白板工具栏、菜单与其他工作区的界面语言。
- 新建卡片样式、宽度、字号和连线默认值集中到“卡片与笔记”，背景和显示性能集中到“白板”。增加外观与操作偏好的 JSON 查看、复制与导入，先校验再明确应用；不携带目录、收藏、归档、图床或语言设置，自定义背景图片不会随配置迁移。
- 去掉表格卡片在选中、原位编辑时继承的外层矩形轮廓，只保留单元格网格线和操作控件；修复原生表格编辑区域向左偏移导致第一列文字被裁切的问题，取消不必要的滚动栏预留，避免挤窄最后一列。不改变普通笔记外框、手动尺寸或原生编辑器的光标空行。
- 新增 Markdown 笔记“索引卡”和“便签卡”：索引卡使用侧边色条和标题分割线，便签卡使用跟随卡片颜色的柔和底色与小折角；支持浅色、深色、折叠及低缩放视图，保留锁定标记和自定义边框。
- 顶部“卡片”提供六种外观预览，窄面板自动改为三列或两列；单选或同色多选时，缩略图显示当前卡片颜色。
- 新样式支持默认设置、批量切换、样式复制与撤销重做；样式仅保存到白板，不修改源笔记。已有卡片不自动换样式，固定尺寸笔记切换时保留阅读位置与嵌入内容。

- Settings now have eight responsive categories, Chinese/English/Obsidian language selection, cross-category search, confirmed category resets and strictly validated preference profiles. English covers settings and appearance dialogs, not the whole plugin.
- Added Index and Sticky note card styles with responsive previews. Table cards no longer inherit an outer selection frame; native table column clipping is fixed without removing grid lines or editing controls.

验证：4,267 项自动化测试、7 项发布脚本测试、309 项 Obsidian 原生设置交互与布局检查通过；设置页完成中英文、浅色与深色、桌面及 640 / 420 px 窄面板检查。此前卡片样式和表格修复分别通过 69 和 166 项原生检查。

## 1.3.22

- 固定尺寸笔记卡片切换透明、实色、彩色标题栏和纸笺时原地更新外观，保留正文滚动位置及嵌入内容，不再重复读取笔记和重新渲染 Markdown。自适应卡片继续使用原有尺寸测量流程。
- 修复只打开标题编辑、未修改就退出也会生成固定别名的问题；保持默认标题跟随笔记文件名，实际修改、清空标题与撤销行为保留。
- 修复纸笺背景颜色设置不生效：纸面和双线间隙同步染色，浅色、深色主题采用不同混合强度，保留正文内边距、字体与折叠尺寸。

- 本次公开发布同时包含 1.3.19–1.3.21：新增彩色标题栏与双线纸笺样式、分组四边调整，修复缩小分组后的展开冲突与悬浮工具条误消失，并优化长文本卡片和编辑操作条。
- This release also includes 1.3.19–1.3.21: colored title bands and double-line paper cards, four-edge group resizing, safer expansion after shrinking groups, reachable hover controls, and smoother long-note editing. Fixed-size cards now retain their reading position when changing styles; unchanged titles no longer create aliases, and paper-card colors apply correctly.

验证：4,198 项自动化测试、160 项 Obsidian 原生交互 / 布局检查通过；另确认阅读位置修复前 500 → 0、修复后保持 500。

## 1.3.21

- 新增 Markdown 卡片“彩色标题栏”和“双线纸笺”：标题栏按卡片颜色显示可编辑标题；纸笺使用细双线与回形针装饰，保持 Obsidian 正文字体。透明与实色样式仍可选。
- 顶部“卡片”页提供四种样式预览，支持批量设置、复制样式和撤销；编辑中切换保留原生 Markdown 草稿，并重新同步正文和编辑器尺寸。
- 外观设置可选择新建或插入 Markdown 卡片的默认样式；已有卡片、媒体和表格保持原样。样式随白板保存，不改变源笔记或文件名。

验证：4,186 项自动化测试、124 项 Obsidian 原生交互 / 布局检查通过；完成浅色和深色截图检查。

## 1.3.20

- 修复切回窗口、在卡片内松开鼠标后悬浮工具条不能沿间隙继续访问的问题，无需先移出再重新进入卡片。
- 长文本卡片复用未改变正文的渲染标识，减少编辑相邻卡片时重复序列化大段文字；正文、折叠状态、来源和嵌套属性变化仍正确刷新。
- 编辑操作条突出“保存”，保存失败时就地显示“重试”；窄窗口优先收起重复标题，保留编辑状态与恢复提示，横向空间不足时操作可完整滚动访问。

验证：4,158 项自动化测试、126 项 Obsidian 原生编辑 / 布局检查通过；完成浅色和深色界面截图检查。

## 1.3.19

- 修复折叠组内卡片后缩小分组，再展开时误报跨组冲突：按折叠卡片实际可见范围识别成员，展开时自动撑开分组，再次收起时恢复手动调整后的范围。
- 鼠标从卡片移向悬浮操作条时沿途保持按钮可见，离开后再收起；不增加遮挡层，保留连线入口及键盘焦点。
- 双击分组内部空白可直接选中分组，拖动上、下、左、右四条边调整范围；组内内容保持原位，支持缩放、撤销及取消，锁定分组不允许调整。

验证：4,145 项自动化测试通过；Obsidian 原生交互与连续编辑检查共 74 项通过。

## 1.3.18

- 重排卡片操作区：笔记卡片突出“编辑 / 阅读”，文本卡片突出“编辑”，关联预览、自适应和折叠保留紧凑图标；工具条根据实际宽度和顶部工具栏高度避让卡片正文、画布边缘与连线入口。
- 折叠笔记和文本的展开按钮收进标题条，不必先寻找悬浮工具栏；右侧留出连线操作空间，次要阅读入口在选中或靠近时显示。
- 长篇笔记新增“继续阅读”，按卡片可见高度逐段滚动，到底自动隐藏；空白笔记可点击提示直接使用原生 Markdown 编辑器。判空基于实际 Markdown 内容，避免误挡分隔线及异步渲染内容。
- 顶部样式工具栏改为对象与模式、具体参数两个层次，在窄窗口中按字段换行；统一轻边框、紧凑按钮和浅色 / 深色主题。保留透明卡片、原有填色、正文尺寸及 Obsidian 字体。

- 本次公开发布同时包含 1.3.15–1.3.17 的长文滚动、展开碰撞避让和收起后布局回收；恢复记录随白板保存，手动重新整理时优先保留用户的新布局。

验证：4080 项自动化测试及 74 项 Obsidian 原生交互 / 布局检查通过。实际浅色 / 深色截图与动画联动尚待完成视觉验收。

## 1.3.17

- 笔记卡片操作集中为编辑、右侧阅读、关联预览、自适应与折叠；文本卡片提供编辑、自适应高度与折叠。自动适应状态清楚可见，关闭时保留当前尺寸。
- 卡片工具条贴近卡片右上方，随视口位置避让边缘和连接控件；50%–200% 缩放下按钮保持 28 像素，调整大小的目标保持 24 像素。工具条空隙不会误触卡片拖动。
- 统一折叠条、轻边框、单层选中轮廓和底部标签；保留 Obsidian 正文字体、Markdown 标题与透明背景。修复透明卡片折叠后被旧样式覆盖成白底的问题。
- 控件位置计算复用每帧的画布尺寸，不在每张卡片更新时重复读取布局；编辑、锁定、只读、文件变化和白板切换均验证当前对象后执行。

## 1.3.16

- 收起已展开的卡片、分组或分支时，回收自动让位产生的空白，并恢复相邻对象的位置和分组尺寸；仍在阅读的其他卡片继续保留足够空间。
- 自动高度测量和文本编辑产生的后续增高也纳入恢复，重开保留最新内容尺寸；恢复记录随白板保存，关闭重开后仍可收起还原，支持撤销与重做。
- 手动拖动、缩放、增删节点或修改结构后优先保留新的布局；仅改文字或颜色不会丢失有效恢复记录。损坏或过期的恢复记录安全忽略。旧版已产生且未记录原位置的空白不会猜测还原。


## 1.3.15

- 长篇笔记展开或达到自动高度上限后，可直接在卡片内部滚动阅读；滚动到边缘不会带动白板平移或缩放，Ctrl / Command 缩放仍保留。透明背景与手动卡片尺寸保持不变。
- 展开让位按实际可见节点判断碰撞，避免把导图节点间空隙中的无关卡片推走；分组范围、整树移动和隐藏后代随动仍保留。
- 补充透明长文、表格、图片、PDF 与折叠附件混排的回归验证，覆盖延迟尺寸测量、分组展开与保存重载。

## 1.3.14

- 自由白板节点展开或正文自动增高时，受影响的相邻节点自动向下让位，原分组按需扩容；保留连线、锁定对象和原分组归属，展开及让位可一次撤销。手动移动、扩大分组与显式关闭的导图自动排版保持原有行为。
- 白板中的 B 站 / YouTube 卡片新增「记下此刻」和「截取画面」，直接保存 Markdown 时间点及 PNG 截图，并在原视频旁生成带连线的摘录卡片。
- 点击白板摘录的时间链接优先定位到同一白板上的来源播放器；保留分 P 身份，保存失败可重试，原视频不因新增摘录连线而重载。
- 在线卡片按需加载独立播放器；窄卡片显示图标操作，关闭、折叠或离开渲染区域时释放播放器。
- 修复媒体时间链接中空格经 Obsidian 回调变成加号、误报其他仓库或找不到来源的问题；白板直接解析旧时间链接，保留外部媒体引用路径和文件名中的真实加号。

验证范围：自动化回归测试和合成界面验收已通过；真实 B 站 / YouTube 的登录、播放与跨域截图尚未完成受支持 Obsidian 桌面版本的实机验收，平台限制仍可能影响使用。升级前请备份白板文件和插件设置。

## 1.3.13

- 在线视频默认只显示画面和官方播放控件；采用插件内主页面 / 侧栏布局，不自动弹出网站窗口或铺开整个网页。

- 新增在线视频「记下此刻」和「快速截图」：实际时间固定到草稿，支持纯时间点、文字和 PNG 画面保存，截图时间点可回跳并发送到白板。
- 修复播放器融合回归：恢复 B 站 / YouTube 在线链接、插件内嵌隔离播放器（主页面 / 侧栏 / 独立工作区）、实际播放时间同步、跳转、倍速和分 P 显式切换；不再把在线来源当作仓库文件。
- 恢复旧影笺在线视频笔记与时间戳入口；新摘录追加到 Markdown 笔记，保留已有正文和来源。
- 白板粘贴视频链接显示平台预览，提供在线视频笔记入口；媒体选择器与独立工作区恢复在线链接入口。
- 保留原播放器的安全短链解析和登录页面流程，并修复异步导航/旧跳转覆盖、草稿切换和重复创建笔记的边界情况。
- Restore the online-player branch lost during the merge, with playback embedded in the plugin, verified playback time, seeking, rates, and explicit Bilibili part changes. Legacy notes and timestamp links remain usable without installing Yingjian.

## 1.3.12

- 折叠的 Markdown 卡片新增右侧阅读入口，复用 Obsidian 原生阅读视图查看完整正文，保留折叠状态、透明设置与白板布局。
- 折叠对象的展开按钮移到右上方独立位置，与四向连线、添加子节点入口分开，修复窄卡误触。
- 折叠、自适应和图片操作按钮由整张卡片悬停触发；离开后延迟收起，移向按钮时保持可点，选中或键盘焦点时持续显示。原位编辑时继续收起以免遮挡。
- 保留连线锚点和分支控件原位置，避免挤占紧凑思维导图的父子间距。

- Separate expand controls from connection targets, including narrow folded objects.
- Read folded Markdown cards in Obsidian's native sidebar without changing their fold state, transparency or board layout.
- Keep action docks reachable across the hover gap with delayed dismissal and persistent selection/focus visibility; preserve native editing and connection geometry.

## 1.3.11

- 修复旧版已折叠分组无法点击展开：恢复紧凑分组标题及按钮的鼠标命中区域，保留原分组和子项数据。
- 白板粘贴网页链接直接生成网页卡片；选中对象时同样可用，原位编辑时保留编辑器自身粘贴行为。

- 新增网页卡片（默认 640 × 460）：通过插入菜单、粘贴或拖入 HTTP(S) 链接创建；支持打开、复制、修改链接、连线和紧凑折叠。
- 网页默认以大预览区域显示，顶部集中放置链接操作，调整尺寸时保留网页浏览状态，折叠与移出渲染范围时释放预览；保留 Markdown 链接，导出原生 Canvas 时生成链接节点。
- 图片卡片新增极速图床上传按钮，已托管图片可复制链接；保留本地附件和加载回退，上传期间锁定对象不会覆盖当前内容。
- 修复宽表格超过卡片上限后右侧裁切：普通表格自动换行适配，高列数表格可横向滚动。修复进入编辑后测量误带文本留白导致卡片撑宽。

- Add webpage cards with large sandboxed previews, compact folding and native Canvas link export.
- Add image-host shortcuts while keeping local attachments and fallback rendering.
- Fix clipped wide tables and extra padding in table draft measurements.

## 1.3.10

- 表格卡片直接显示单元格网格，去掉外层文本框与外框编辑入口，保留选中、缩放和折叠操作。

- Markdown 表格默认随内容适配宽高，尊重手动调整和关闭自适应；排除代码、注释与属性中的表格示例。
- 收紧表格留白与行距，透明底色搭配细单元格线，修复表头与正文列宽错位，预览与原位编辑保持一致。

- 分组保留边框，恢复边框线型、粗细和颜色设置；折叠分组仍显示所选边框。
- 分组支持复制、粘贴边框样式；图片、PDF、音视频及子白板继续无边框。

- 统一紧凑折叠为最大 180 × 40 的标题条；图片可折叠，无边框媒体不再显示无效边框设置。

- Groups keep editable borders; Markdown tables automatically fit content with transparent fills and fine cell grid lines.
- Compact folded objects and context-aware appearance controls reduce wasted canvas space.

## 1.3.9

- 无边框对象不再显示边框工具：图片、PDF、音视频和子白板收起无效格式栏；分组仅保留背景与分割线。
- 混合选择时边框修改仅作用于文本和笔记；样式复制与粘贴不再向其他对象写入边框参数。
- 连线自身的样式与颜色操作保持独立。

- Remove inapplicable border controls and empty style panels for frameless objects.
- Mixed-selection border edits and style transfer apply border properties only to text and note cards.

## 1.3.8

- 图片、PDF、音视频、子白板及分组取消装饰外框，文本与笔记保留原有边框；选中轮廓与缩放手柄独立保留。
- 内容、分组和子节点折叠统一为最大 180 × 40 的紧凑标题条，单击箭头或双击展开，恢复原尺寸。
- 图片新增折叠入口；折叠后的框选、连线锚点、视口裁剪与缩略图共享显示尺寸，旧白板无需迁移。
- Obsidian 原生 Canvas 的不支持格式附件取消占位外框，不影响 Markdown 笔记。

- Frameless media and board objects; Markdown and text retain their document borders.
- Compact folded titles (up to 180 × 40), with exact expanded dimensions preserved and matching selection, edges, and minimap geometry. Images can now fold too.
- Remove the placeholder frame for generic unsupported attachments in native Canvas.

## 1.3.7

- 支持链接电脑中、仓库外的本地视频与音频；原文件保留原位，仓库仅保存小型引用文件。
- 外部媒体沿用白板卡片、侧边栏及独立播放器，支持播放进度、时间点摘录和视频截图；原文件移动或变化时提示重新关联。
- 异步加载媒体时防止重复加载，暂停或关闭后不会因迟到结果自动播放。
- 外部媒体的选区 Markdown、大纲及 Canvas 导出保留播放器与时间点链接，避免打开内部引用文件。
- 修复已有播放器跳转时间点后没有激活对应标签页的问题；页面关闭或插件卸载后不再执行过期切换。
- 将“写下此刻”移到右侧上方，时间轴放在其下；左侧专注观看，窄侧栏保留写作/时间轴切换。
- 新增覆盖白板、思维导图、阅读、写作、音视频、设置和排错的完整中英文教程，仓库首页与发布页提供入口。

**English**

- Link local video and audio outside the vault without copying the original files. Reuse the board, sidebar and standalone player, timestamp notes and frame capture.
- Move the composer to the upper-right above the timeline, refine media controls, and keep a writing/timeline switcher in narrow panes.
- Prevent late asynchronous loads from playing after pause or closure. Preserve playable timestamp links in external-media exports and activate an already-open player tab when following a timestamp.
- Add complete Chinese and English user guides covering the current workflows, settings and troubleshooting.

## 1.3.6

- 将文件类型并入媒体工作区标题，移除观看区重复标题，减少顶部占用。
- 扩大摘录编辑区并简化嵌套边框；截图放入固定附件条，正文独立滚动。
- 优化窄时间轴布局：长文与截图使用完整内容宽度，短记录保持紧凑排列。
- 减轻白板媒体卡片的重复边界，收紧音频留白，明确标题和操作主次；保留字体继承及原生播放入口。

## 1.3.5

- 深度打磨媒体工作区：观看、写摘录与时间轴保持独立分区，统一标题、边界、间距和操作层次。
- 收紧时间轴短记录的时间、正文与操作布局，让阅读更连贯，减少重复边框和空白。
- 优化窄侧栏与矮窗口中的分区滚动，保留保存摘录和时间轴翻页入口。
- 精细调整白板媒体卡片的深色画面、播放入口、音频布局与摘录操作组；保留 Obsidian 正文字体及原生播放操作。

## 1.3.4

- 本次 GitHub 发布包含 1.1.0–1.3.3 的累计更新：内置音视频卡片、主页面/右侧栏/独立窗口播放器、时间点摘录、视频截图、字幕、片段循环，以及媒体工作区和白板播放器界面重设计。
- 修复跳转完成后加载提示仍然显示的问题；按实际帧就绪状态结束提示，避免误报等待状态。
- 修复连续快进、后退使用旧进度快照的问题，按钮、菜单与键盘统一以播放器的当前时间计算。
- 修复旧全屏请求延迟返回时退出新播放器全屏的问题，异步清理只处理对应请求。
- 修复媒体在关闭或切换期间被替换后继续使用旧进度和循环区间的问题；保留倍速、音量和未保存草稿。
- 修复播放器关闭异常时未释放截图预览和草稿编辑占用的问题，保证其余清理仍然完成。

## 1.3.3

- 深度调整白板媒体卡片：视频标题、画面与摘录底栏统一为深色外壳，音频采用独立的轻量布局；保留 Obsidian 字体和原生播放控件。
- 将记下此刻与截图组成紧凑操作组，统一折叠态、悬停、焦点及极窄卡片的操作布局。
- 增加真实加载、缓冲与定位提示，不占视频布局空间；暂停、错误和卸载立即清理，已释放播放器的事件不能重新显示提示。
- 修复加载时立即暂停被误报为播放失败，以及旧播放请求失败时卸载新请求使用的播放器。

## 1.3.2

- 打磨白板播放器：统一紧凑标题、视频边界、单行摘录栏和圆角，摘录靠左，更多选项靠右。
- 播放前使用圆形播放入口，补齐按钮禁用、键盘焦点和菜单展开状态；继承 Obsidian 字体及深浅主题。
- 小尺寸卡片自动切换图标布局，极窄时将截图收进更多菜单；提示信息悬浮显示，避免播放画面因反馈文字上下跳动。

## 1.3.1

- 简化白板内音视频播放器：保留原生播放、进度、音量与倍速，底部仅保留单行记下此刻、截图与更多，不再重复显示整排播放控制。
- 跳转时间、前后快进、片段循环、全屏及画中画移入菜单，展开不挤占视频画面；完整媒体工作区保持原有布局。
- 菜单随播放器卸载关闭，精确跳转弹窗支持输入校验与过期操作保护；鼠标、键盘、缩放后的菜单定位使用当前窗口坐标。
- 修复原生倍速在重新打开后回退、低高度侧栏保存按钮越界；原生倍速与完整播放器保持同步。

## 1.3.0

- 重新设计媒体工作区：左上播放、左下写摘录，右侧时间轴独占整列；观看与写作连在一起，保存和翻页操作固定可见。
- 精简标题栏，切换播放位置和发送白板集中到 Obsidian 原生菜单，支持鼠标与键盘定位；宽度设置收进布局面板，可一键恢复均衡。
- 时间轴改为纵向时间标记与连续正文，新增舒展/紧凑密度切换，不重建条目或打断正在输入的摘录；布局偏好随同一媒体的窗口迁移保留。
- 适配窄侧栏、短窗口、音频、收起画面与专注播放；继承 Obsidian 字体和深浅主题，减少冗余图标和内容分割线。

## 1.2.2

- 重构媒体工作区：左侧观看、右侧时间轴与底部摘录区，保存操作固定可见；窄侧栏与短窗口切换记录面板，减少垂直占用。
- 新增收起画面与观看区宽度调节，不重建播放器；同一媒体切换主页面、侧栏和独立窗口时保留布局偏好。
- 草稿显示真实截图，时间轴按需显示本地截图缩略图，可用原生窗口放大；清空、换源或关闭时释放预览资源。
- 新增当前播放位置、最后一条摘录定位；时间轴固定每页最多 50 条，搜索仍覆盖所有已读取摘录。播放高亮使用缓存时间索引，避免每帧扫描全部记录。
- 统一紧凑标题栏、分栏边界、搜索筛选、时间标签与操作层级；继承 Obsidian 字体、强调色及深浅主题。

## 1.2.1

- 重做媒体工作区：观看区与记录区并排，摘录编辑和时间轴独立分区；窄侧栏使用“写摘录 / 时间轴”切换，切换不会重建播放器或丢失输入。
- 统一文件标题、播放位置切换、主题色、字体、间距和按钮层级，兼顾深浅主题与短窗口；音频不占用视频式大画布。
- 播放与摘录分成两组常用控制，精确跳转、A–B 循环、全屏和画中画收进“更多”，小窗口自动收紧；修复矮音频卡工具被裁切。
- 时间轴新增文字/截图筛选、清空搜索、正文展开与收起；筛选覆盖所有已读取摘录，仍按 50 条分批挂载。
- 摘录时自动回到编辑区，固定时间点单独显示，保留 Markdown 正文、截图等待锁和保存失败重试保护。

## 1.2.0

- 新增完整媒体工作区：主页面、右侧栏和 Obsidian 独立窗口；专注播放模式隐藏记录区，音频可在后台继续播放。
- 不打开白板也可播放和记录。时间点、Markdown 文字与视频截图写入普通笔记，时间轴支持搜索、定位和分批显示；记录可送回白板并建立媒体来源连线。
- 窗口间共享播放位置、倍速、音量与 A–B 循环，最近 80 份媒体的进度合并保存；播放另一份媒体时暂停其他播放器，避免重叠播放。
- 新增精确时间跳转、原生全屏与画中画、同名 VTT/SRT 字幕；字幕和媒体按播放需求加载，关闭时释放资源。
- 旧影笺的本仓媒体笔记与时间点可在内置播放器打开，不再要求其他播放器插件；原笔记正文与锚点保留。
- 摘录采用串行原子追加和稳定 ID 重试；有未保存摘录时保护窗口/文件切换，关闭重开可继续本次会话中的草稿。
- 修复同位置换文件误续播、旧播放器迟到事件覆盖新进度、截图重试重复附件、窗口打开失败丢失原播放器等边界问题。

## 1.1.0

- 新增内置音视频卡片：从文件列表、搜索结果拖入，或在插入菜单中选择；支持折叠、调整大小、连线与批量撤销。
- 白板内直接播放，支持原生进度与音量、0.5–2 倍速、前后 10 秒和 A–B 片段循环，无需其他播放器插件。
- 在播放位置创建 Markdown 文本摘录，并用时间链接返回对应白板媒体卡片；视频截图可保存为普通 Markdown 笔记。
- 媒体仅在点击播放时加载，离屏、折叠或卸载时释放资源；拖动和调整尺寸复用播放器，运行时播放位置不触发白板保存。
- 媒体路径与时间参数严格校验；切换白板、媒体移动或替换后拒绝过期摘录，防止错误关联；搜索、写作和阅读不会把二进制媒体作为 Markdown 读取。
- 侧边音视频入口直接使用内置功能。原有笔记和兼容协议保留。


## 1.0.44

- 本次 GitHub 发布包含 1.0.37–1.0.43 的累计更新：Markdown 与分组稳定性修复、从 Obsidian 拖入 PDF/图片/笔记、影笺联动，以及阅读桌、空间总览和整理工作台改版。
- 重排白板侧栏：宽侧栏采用纵向内容导航与独立索引，窄侧栏自动切回紧凑横排；整理白板和分组预览固定在底部。
- 重做顶部对象编辑栏：宽画布合并为单行，样式属性以图标与当前值展示；小窗口自动分行并保留横向滚动和键盘导航。
- 将底部背景、网格和缩放控制合并为居中工具条，减少画布遮挡；创作工具栏同步收紧间距和视觉层级。


## 1.0.43

- 重构空间总览：顶部分类导航释放内容宽度，白板采用大缩略图画廊；常用筛选与统计按需展开，详情支持独立浏览与返回。
- 重构整理白板：整理范围与布局选项集中在左侧，大预览集中显示变化，底部保留结果摘要、定位开关与应用操作。
- 重构阅读桌和引用原文：紧凑材料索引、连续正文、清晰来源与翻页操作，保留原生 Markdown、PDF 与 Obsidian 正文字体。
- 完善窄窗口、短窗口与深浅主题布局，优化导航重建后的键盘焦点和筛选展开状态。

## 1.0.42

- 重排左侧空间导航：图标页签、轻量搜索与范围切换、清晰的白板树和固定常用入口。
- 重做顶部悬浮编辑栏：对象身份、编辑模式和属性值分层呈现，窄窗口保留滚动入口。
- 重做插入面板：已有笔记作为主要入口，图片、PDF、视频与表格集中为材料区，结构操作独立排列。
- 更多工具支持全部、整理、思维导图、工作区分类筛选；搜索跨分类，清空后回到原分类。
- 统一侧边创作工具、底部视图控制与总览的间距、主题配色和焦点状态，保留 Obsidian 字体与白板背景设置。

## 1.0.41

- 支持从 Obsidian 文件列表与搜索拖入已有 PDF、图片和 Markdown 笔记，保留原路径与 PDF 页码；混合批次可一次撤销，不移动白板视角。
- 图片按原比例预读，限制解码并发与等待时间；文件失效、跨仓库或白板切换时阻止错误插入。
- 深化影笺视频笔记联动：白板材料入口、可用播放器快捷命令、时间点原生回看、已保存截图笔记识别与列表自动刷新。
- 修复视频摘录的块引用、重复时间链接、来源校验与刷新选择边界；保留原播放器和原笔记的数据。


## 1.0.40

- 深度审计并修复 37 类独立问题，补充失败复现、并发边界和回归测试。
- 写作与 Markdown：兼容 CRLF、空属性区及复杂链接，保留正文标题、代码和段落；修复回退编辑器漏保存、章节批注过期覆盖及失败重试重复写入。
- 思维导图与分组：保留各树布局配置、复制时的内部关系、子白板默认线型及 PDF 页码；修复折叠组选择、嵌套分组移动、锁定后代展开和折叠文本合并。
- Obsidian 集成：修复特殊文件名来源、原生拖入、空结果标签筛选和保存视图冲突；Bases 导出保持范围与精确标签一致，阅读桌及时更新来源与相对路径。
- 编辑与恢复：无变化的操作不再清空重做；工具栏按键不再误触画布；大纲使用卡片独立标题并保护编辑草稿；快照恢复检查循环嵌套、文件类型、会话归属与最终保存结果。

## 1.0.39

- 完成本轮稳定性审计，修复 22 类独立问题，补充失败复现与回归测试。
- 分组移动、对齐、整理继续保留折叠分支的整体关系；整理边框包含隐藏与锁定成员，防止吞入无关对象或超出父组；复用折叠组保留嵌套分组和关联分支。
- 修复编号任务切换列表时复选框残留、转义格式符被误删、跨段反引号破坏空行，以及合法 YAML 结束行失去保护的问题；完善保存期间复制草稿的键盘操作和剪贴板异常反馈。
- 修复 Markdown 材料导入将分隔线、缩进代码和隐藏注释当作主题，以及行内反引号吞掉后续内容的问题；合并材料正确剥离属性，拖入笔记兼容带注释的 URI 列表。
- 搜索定位按照实际工具栏占位放置目标，保留现有缩放；旧连线标签、筛选和 PDF 翻页弹窗重新检查当前对象，防止覆盖较新内容或修改其他白板；PDF 右键翻页使用已知页数限制。
- 保持透明卡片、原生正文字体、文本框 40 像素下限，以及自适应关闭、折叠展开、编辑保存与撤销行为。

## 1.0.38

- 修复矮分屏中顶部样式工具、左侧工具带与底部画布设置相互遮挡的问题；批量编辑在极窄窗口中保持单行滚动和键盘可达。
- 修复短窗口中保存、取消操作条遮住 Markdown 工具的问题；编辑时压缩底部导航为可横向滚动的一行，保留所有操作入口。
- 修复通过“更多白板工具”整理思维导图后内容落到顶部工具栏下面的问题；先关闭菜单，再根据最终界面占位定位，兼容搜索和最近使用入口。
- 修复右到左界面中工具栏左右方向键走反的问题，继续保留原生下拉框、输入法及快捷键行为。
- 补充事件顺序、最近使用、键盘方向及短窗口回归验证；保留文本框 40 像素下限、折叠展开和自适应关闭行为。

## 1.0.37

- 重新布局知识空间侧栏：常用操作、四类导航、搜索与白板目录形成清晰层次，收藏和空间切换统一收纳，底部保留整理白板与分组预览入口。
- 白板顶部编辑区改为上下两层：上层固定对象身份及编辑、文字、背景、边框入口，下层独立滚动具体参数，切换工具保留 Markdown 草稿与选区。
- 左侧创作工具整合成一条紧凑工具带，通过细分隔线区分选择连接、创建内容与组织整理；同步统一背景设置、视图导航和总览的尺寸与视觉层次。
- “适应全部”和“聚焦所选”按实际工具栏占位计算可用画布，避免定位后的内容被顶部编辑栏遮住；日常选中与工具切换不主动移动视角。
- 优化窄分屏、短窗口和键盘操作的布局，保留原生正文字体、透明卡片和文本框 40 像素下限。

## 1.0.36

- 本次 GitHub 发布同时包含 1.0.17–1.0.35 的累计更新：重排侧栏、编辑工具栏与阅读工作区，支持从 Obsidian 拖入已有笔记，并优化大型白板、思维导图、Markdown 编辑与 PDF 资源管理。
- 修复单行文本框向上缩小时停在 100 像素、底部留下过多空白的问题，文本最小高度调整为 40 像素，紧凑时同步收拢正文与编辑器的上下留白。
- 修复较矮文本框仅调整宽度时高度突然增大，以及按住 Shift 缩小时反而放大的问题。普通卡片、分组与媒体的尺寸规则保持不变。
- 统一文本缩放、精确尺寸、保存读取和折叠展开的高度校验；补充不同缩放比例下拖动预览、保存重载、撤销重做与思维导图文本的回归验证。

## 1.0.35

- 重排白板顶部编辑栏：编辑、文字、背景和边框直接切换，属性与复制样式保持同一行；窄分屏收起按钮文字，保留同一组可访问控件与焦点。
- 卡片与文本使用统一的外置操作条；折叠和预览离开正文区域，右下角独立显示缩放手柄。透明底色、正文排版及 Obsidian 字体设置保持一致。
- 连线端点采用轻量圆点提示，靠近时展开加号；子节点折叠与逐层展开入口保持可见，与调整大小操作分离。
- 分组重排标题、内容折叠与子节点控制；展开时不增加正文占位，窄折叠框内使用两行布局。
- 更多白板工具改为分类导航与命令列表双区，插入面板分为材料网格和结构命令；适配短窗、窄窗、深浅主题和键盘操作。
- 修复分屏缩窄后已聚焦的属性控件被裁切的问题；仅在宽度改变时显露焦点，不干扰手动滚动或白板视角。
- 工具切换保留原生编辑草稿与选区；忙碌状态阻止重复操作，重建和关闭工具栏时释放状态监听。

## 1.0.34

- 阅读桌重新布局为内容导航与正文双区：搜索、筛选、目录和关联收纳到左侧，阅读状态与来源入口固定于正文上方，翻篇固定于下方。
- 重设计引用原文预览：文件身份、引用范围与行号分层展示，正文独立滚动，返回、链接和嵌入操作固定在底部。
- 重整知识空间入口区：收集、新建与常用入口统一排布；收藏/空间采用清晰的目的地导航，底部整理与分组入口保持可见。
- 修复阅读列表重建后焦点丢失、窄屏键盘定位只露出部分条目、翻篇后按钮失去焦点，以及已关闭窗口的旧操作仍可能触发的问题。
- 阅读状态切换继续复用原生 Markdown 预览，保留滚动位置；输入法组合期间不拦截翻篇快捷键，空结果自动回到搜索输入。
- 统一深浅主题、原生字体及短窄窗口布局；清理多处重复阅读样式，降低主题覆盖冲突。

## 1.0.33

- 重构白板创作工具：选择与连接、创建内容、组织与工具分为三个独立工具组，保留垂直居中与键盘导航。
- 顶部编辑栏改为原生工具切换菜单，统一 Markdown、文字、背景和边框入口；属性控件与复制外观保持单行，切换外观保留草稿选区与焦点。
- 重排插入面板：已有笔记优先，图片、PDF、表格与白板结构分区；更多工具使用分类命令列表并保留搜索、最近使用与分类跳转。
- 统一标题栏、画布背景与缩放控件、缩略总览的间距和层次；修复窄窗口下部分主题导致撤销按钮无法滚动到达的问题。
- 修复格式下拉框获得焦点后仍被滚动箭头遮住的问题，键盘切换会完整显露目标工具，保持画布视角不动。
- 完成编辑、工具切换、键盘导航、窄宽及浅深主题回归检查。

## 1.0.32
- 重新设计知识空间侧栏：宽侧栏使用纵向栏目导航与独立内容区，窄侧栏切换为紧凑横向导航，减少顶部堆叠。
- 重构空间总览为以内容为中心的资料库：扩大白板缩略图，详情按需展开，增加直接打开入口与明确的画廊/列表切换，筛选条件集中收纳。
- 整理白板使用独立参数栏和大预览；分组预览采用双列画廊与窄窗图文列表，移入分组优化目标列表及固定操作区。
- 改进详情返回焦点、短窗口滚动、深浅主题与键盘可达性；保留原生字体、透明卡片及既有白板内容。

## 1.0.31

- 重排知识空间侧栏：收集与新建入口集中在顶部，卡片/白板/任务/大纲采用分区导航，整理白板与分组预览固定在底部，短窗口可独立滚动内容。
- 将顶部编辑栏重构为单行分段布局，保留 Markdown、文字、背景与边框编辑；适配窄窗横向滚动、深浅主题、键盘焦点与双向文字布局。
- 画布设置移至左下，缩放与总览移至右下，中央留空允许直接操作白板。
- 重绘插入与更多工具面板，增加整理、思维导图、工作区三类快捷定位，保留搜索与最近使用；矮窗口自动扩大工具面板可用空间。
- 完善两列侧栏导航的上下方向键、菜单关闭状态与小窗口布局。保持正文字体、透明卡片、背景设置及白板数据不变。

## 1.0.30

- 修复文本框自适应高度开关使用旧渲染状态的问题：快速再次点击或等待编辑保存时，按当前节点状态切换，避免关闭操作重复变成开启。
- 文本框按钮与右键入口共用实时状态切换逻辑，关闭后固定当前尺寸，继续支持拖拽调整、撤销与保存重载。

## 1.0.29

- 重排整理白板工作台：常用布局、参数与高级对齐分层，扩大布局预览区，保留预览比较、命名预设和撤销。
- 重新设计白板搜索：搜索框、筛选范围与结果区各自独立，结果明确展示标题、摘要和来源，适配窄窗与短窗口。
- 合并底部背景、网格吸附、缩放和总览控制，新增总览快速开关；窄画布自动分行，减少分散工具对画布的占用。
- 统一工具表面、间距、焦点与深浅主题表现，继续使用 Obsidian 界面和正文字体。
- 修复短分屏中编辑按钮换行被裁切，以及搜索结果滚动时静止鼠标干扰键盘选择。

## 1.0.28

- 重排白板创作工具：侧边保留 8 个常用操作，图片、PDF、表格、已有笔记与白板结构集中到新的插入面板。
- 更多工具改为按用途分组的双列面板，继续支持搜索和最近使用，窄窗自动切换排列。
- 统一两个工具面板的开关与键盘焦点管理，切换面板、按 Esc、点击空白或执行工具时正确收起；修复小窗工具被遮挡、重开后焦点不可见和空搜索清除按钮仍显示。
- 重新组织左侧导航的层级、树状关系和选中状态；统一上方格式分类与工具面板视觉。

## 1.0.27

- 重新设计知识空间侧栏：收集入口、快捷操作、主导航与结果列表采用统一层级，优化白板树、长名称、任务列表与窄侧栏。
- 白板顶部格式栏改为类别与属性两层，文字、背景和边框设置有明确标签；保留 Markdown 编辑及批量连线操作。
- 统一创作工具、更多菜单、背景与缩放控制的间距、表面和焦点样式，沿用 Obsidian 的界面与正文字体。
- 编辑保存、取消及错误提示移到白板固定界面层，不随卡片缩放，也不会因卡片靠近画布边缘而被裁掉。
- 工具栏、缩略图和编辑操作依据实际控件高度避让；改善较矮分屏中的导航可访问性，支持深浅主题与减少动态效果设置。


## 1.0.26

- 增强 Obsidian 文件管理联动：重命名或移动笔记、PDF 和目录后，白板文本摘录的来源引用同步更新，保留页码、行号、别名与定位片段；只迁移可确定的生成来源，不修改普通正文或代码示例。
- 写作模式记录的草稿路径跟随原生文件移动与改名，继续打开同一份草稿；兼容已打开及未打开白板，并保留写入冲突保护。
- 修复中文输入法确认候选字时命名弹窗提前提交的问题；已被原生组件处理的 Enter 不重复执行。
- 精确匹配卡片内 Markdown 格式快捷键，避免额外按下 Shift 时意外改写草稿，保留原生组合键处理。
- 原生编辑器和嵌入笔记的链接由各自组件处理，白板不再重复打开或抢走标签点击；普通卡片链接保留新标签、分屏、独立窗口等原生修饰键行为。

## 1.0.25

- 支持从 Obsidian 文件列表、搜索结果和内部链接拖入已有笔记，在鼠标落点生成关联卡片；原笔记保持原位，不复制或重建文件。
- 多选笔记一次拖入时自动分行排列、全选新卡片，支持整批撤销；拖入过程保持白板视角。
- 兼容 Obsidian 原生文件引用、内部链接及同库 URI，保留已有笔记摘录、PDF 和外部附件的拖入行为。
- 拖入时同步阻止父级视图误打开笔记；等待编辑保存后再次校验白板和文件，避免切换页面、文件移动或删除时插入过期引用。

## 1.0.24

- 文本框折叠按钮旁新增「自动适应高度」开关；普通文本默认关闭，开启后保持宽度、随 Markdown 正文增减高度。思维导图主题继续使用原自动排版规则。
- 固定尺寸的长文本可在框内滚动阅读，滚动到边缘不会误触白板平移或缩放；Ctrl / Command 缩放及表格、代码块、公式横向滚动保留。
- 手动拖拽及精确调整文本尺寸会关闭自动适应，避免自动测量覆盖手动高度。折叠、展开、撤销、重做和重新打开均保留偏好。
- 文本编辑和预览共用尺寸策略；关闭开关、修改宽度或切换样式后，过期测量不会覆盖新尺寸。固定文本编辑跳过额外的 Markdown 尺寸测量。
- 新建普通文本使用适合书写的固定尺寸，仍在原位置编辑，不改变白板视角。

## 1.0.23

- 思维导图关系面板共享本次校验索引，减少重复查找、空查询匹配与无关节点扫描；关系选择按层遍历，仅收集所需对象。
- 修复极宽分支在导航、折叠、逐层展开及折叠可见性计算时触发参数数量上限的问题，保留原有子节点顺序与隐藏规则。
- 连线判重只在存在同端点候选时读取节点，并直接比较有效端口；拖动时复用重接手柄引用，标签内容与坐标分别更新。
- Markdown 行内编辑跳过不需要的整篇换行和代码片段扫描；全词搜索直接读取相邻 Unicode 字符，批量替换合并坐标校验与长度统计。
- 空间总览搜索每次刷新只准备一次查询，多个关键词共用标题和路径文本；批量插入笔记一次核对已有对象标识，保留冲突拒绝与完整撤销。
- 资料库搜索共用规范化查询，截止日期排序与逾期筛选共用当次日期校验结果，编辑后重新计算。
- 侧栏刷新逐项恢复可识别焦点，发现重复目标立即停止，保留滚动位置并避免误聚焦。

## 1.0.22

- 白板工作台大选区刷新和保存选区管理改为一次匹配当前对象，保留选区顺序与删除对象后的实时刷新；关闭工作台后阻止遗留按钮回调修改选区或写入。
- 工作台事务复用已验证的草稿序列化结果；批量替换仅索引所需对象，找到全部目标后停止，保持小选区提前查找与完整回滚保护。
- 文本合并按选区集合检查思维导图关系，统计面板一次遍历完成分类和重复引用统计；长文本名称仅读取首行。
- 笔记文字摘录不再重复拆分整段前文，批量导入共用一次原文和引用准备；链接重定位减少反复拼接，继续校验原文、位置与过期引用。
- Obsidian 搜索跳转逐行读取到命中位置，减少生成索引的整篇行数组；完整校验和、代码围栏及越界回退规则保留。
- 思维导图主题样式直接复用已验证的树索引；大纲导出只排序访问的分支，SVG 可见标签按需要读取 Unicode 字符。
- PDF 缩略图完成、失败、取消或超时后释放页级资源，迟到返回的页面也会清理；同页并发由 PDF.js 延迟清理，继续复用已加载文档。

## 1.0.21

- 连续编辑时立即释放已失效的卡片和文本尺寸测量资源，迟到的渲染回调与子组件安全清理，最新草稿仍独立完成尺寸适配。
- 笔记卡片预览等待实际公式排版结束后再触发自动适配；内联测量兼容直接生成的 MathJax 容器，取消和超时仍使用原有总预算。
- 思维导图逐层展开、自动布局配置和关系编辑共享本次命令的索引，减少重复验证与拓扑构建，保留最终布局和数据校验。
- 修复超多行文本的思维导图尺寸计算触发参数数量上限的问题，改为逐行求最大宽度，避免栈溢出。
- Markdown 隐藏注释采用候选位置扫描，减少长正文和任务行的逐字符探测，保留代码、转义、跨行注释及原文位置。
- 多分组写作按空间查询提取成员，重复大纲分组只展开一次；单组与密集重叠组保留原路径，维持文章顺序与排除规则。
- 跨白板复用按来源路径批量匹配已有笔记，少量与重复引用保留提前结束查询；自动分组在没有现有框时跳过逐对象整板检查。
- 散卡整理按分组分布与实际重复覆盖选择成员查询方式，避免分散多组反复全扫，也避免密集重叠及离群框造成计算退步。

## 1.0.20

- 常规编辑和位置调整保持连线顺序时，不再重建默认连线样式的身份索引；新增、重排和删除后的连线仍按原规则继承或保留各自样式。
- 撤销历史超出预算时仅统计一次当前栈大小，再随移除项递减；暂停写入的白板在拒绝编辑前不再复制整板内容，继续保留回滚与冲突保护。
- 分组总览复用同次空间查询并合并类型计数，保持原白板顺序；移入分组预览去除重复的折叠子树展开，锁定、隐藏与目标障碍检查保持一致。
- 清除 Markdown 格式时复用未闭合链接信息并线性处理转义串，避免畸形链接和大量反斜杠造成重复扫描。
- 白板搜索标题仅读取首个非空行，无关键词摘要仅处理显示所需前缀，减少大笔记的整篇拆分与规范化。
- PDF 文档池直接从闲置候选中执行淘汰，保留获取顺序、计时器与活动租约保护，避免多文档反序释放时反复遍历活动文档。
- 修复连线移出视野再进入、或调整连线顺序后，实际遮挡和点击层级与白板顺序不一致的问题；稳定帧不额外调整 DOM 顺序。

## 1.0.19

- 普通卡片移动、键盘微调和布局成员查询按需建立分组展开索引，空选择跳过无关扫描；保留锁定、隐藏、分组及折叠后代的完整移动语义。
- 批量拖动提交直接比较位置、尺寸和自动适应标记，减少每对象临时数组；保持并发变化校验及全批次取消保护。
- 分散分组的大纲按附近成员建立归属，密集重叠与深层嵌套保留最小框搜索；对齐辅助线省去每帧候选点和邻居数组。
- Markdown 隐藏注释按实际片段生成等长遮罩，避免整行字符数组；混合中日韩文写作字数逐段统计，纯英文保留原生匹配路径。
- 笔记摘录搜索同次解析查询，当前摘录仍匹配时提前完成，减少重复标准化及整组匹配数组。
- 连线标记仅在颜色样式改变时查询，减少拖动期间重复 DOM 查找；修复长连线标签截断时可能破坏 emoji 代理对的问题。
- 原生卡片与文本预览增加一次性资源作用域，取消、超时或替换后迟到注册的清理回调和子组件及时释放，防止已关闭预览继续保留资源。

## 1.0.18

- 全局快捷键判断跳过无关卡片扫描；折叠命令在同次判断中共享父子关系，保留当前编辑、锁定与会话有效性保护。
- 批量连线筛选和样式修改先检查目标范围，只在存在候选连线时计算可编辑端点，减少空选区、过期选区和无关连线的全板扫描。
- 分组父子关系校验仅展开可达分组的包含关系，保留混合循环检测；完全展开的思维导图布局省去隐藏后代的位置快照与位移集合。
- 普通 Markdown 跳过无关隐藏注释解析，行内代码直接定位反引号；代码格式操作逐段计算围栏长度，修复极多反引号引发参数数量上限错误的问题。
- 写作顺序校验直接读取对象标识，草稿按指定顺序提取材料，仅对实际展开的分组排序，减少整板几何排序。
- 折线连线在生成路径时同步收集有效点和段长，减少中间数组；节点渲染标识直接构建所需字段，保留未知字段与原有序列化行为。
- PDF 文档池跟踪闲置文档数量，没有闲置文档时跳过淘汰扫描；保留释放、过期、失败、重载与关闭时的资源清理。

## 1.0.17

- Markdown 上下文按需逐行读取，选中文字建立关联时共享行偏移与围栏检查，避免仅选中开头短语也拆分整篇长文；保留属性、代码、注释及原始字符位置。
- 选区查找限制扫描末端，空选区立即返回；修复起点位于 Unicode 代理对中间时，匹配越过选区起点并可能影响选区外文本的问题。
- 思维导图大纲、主题编辑、后代查询等操作直接读取父子关系，祖先展开合并分组扫描，减少无关折叠几何计算。
- 自动布局逐项比较规则内容与兄弟顺序，省去重复序列化；修复规则仅改变属性排列顺序却触发重排、覆盖手动位置的问题。
- 连线逐帧复用现有 SVG 行标记，节点位置与尺寸直接比较，减少拖动和平移中的临时集合、对象及数组分配。
- 长普通笔记预览跳过无关代码围栏逐行检查；包含围栏的内容继续使用完整规则，并保留截断与 Unicode 边界处理。
- 编辑事务按需构建锁定对象索引，几何校验改为直接比较，保留锁定还原、异常回滚、保存及撤销行为。
- 适应视图改为单遍边界计算，修复极多节点时展开坐标数组导致的参数数量上限错误。

## 1.0.16

- 白板工具栏仅更新已改变的控件属性与文字；未选择对象或连线时跳过无关全板扫描。状态仍从当前 DOM、选区和设置读取，保留重挂载与外部修改后的同步。
- 离屏连线按原有几何边界逐项短路检查，减少不必要的尺寸读取和边界对象分配；跨越视野的线、端口及选中状态保持原行为。
- 思维导图自动主题的备用尺寸计算直接按 Unicode 代码点累加，省去逐行字符数组；导出 SVG 时连线路径和标签共享同次路由结果。
- 笔记选中文字建立关联时，Markdown 行解析只消费至选中行；仍使用完整原文，保留属性前瞻、代码、链接和隐藏注释的校验。
- 笔记片段多词搜索同次复用归一化内容，空查询跳过全列表过滤；保留当前定位、无结果状态和更新后即时读取。

## 1.0.15

- 框选一次收集命中对象；无需处理折叠遮挡时跳过全板投影与父子关系计算。保持分组完整包含、折叠显示范围和选择顺序。
- 对齐辅助线精确命中后停止无意义的候选搜索，保留原来的轴顺序与等距优先级。
- 整理布局按标题排序时，同次操作内每个对象只提取一次标题；整理当前视野先排除离屏对象，再检查分组包含关系。布局应用仍校验锁定及过期预览。
- 资料库筛选与标签统计共享同次同步读取，减少元数据查询；异步载入后的卡片标签仍读取当前 Obsidian 元数据。
- Markdown 行不含注释起始标记、也不在跨行注释内时，跳过字符数组和注释遮罩解析；代码、注释与列表边界规则保持一致。
- 普通正文搜索省去整词边界的 Unicode 扫描；开启整词匹配时继续检查完整边界。

## 1.0.14

- 连线两端已指定端口时直接使用现有端口；折线圆角与标签位置共享本次路径的段长，减少拖动时重复计算，保留全部路由和端点行为。
- 大纲批量导入在首次合法主题时读取一次根主题的自动布局设置；按关系整理布局在同次预览内共享规范化连线对，应用时仍重新校验过期预览。
- 白板缩略图一次收集范围、端点索引和稳定绘制顺序；长文本标题只读取显示所需的开头，避免为短标题切分整篇正文。
- 修复对象类型改变但位置与尺寸不变时，缩略图仍沿用旧分组样式、层级或透明状态的问题。
- 普通正文不含来源标记时跳过逐行来源解析，保留原有换行归一；含来源标记的笔记、PDF 摘录和代码示例沿用完整识别规则。

## 1.0.13

- 白板导航只从已打开会话提取子白板链接，不再为刷新侧栏复制整板正文、布局和写作草稿；普通可编辑副本读取仍保持隔离，取消搜索不发布不完整关系图。
- 连线渲染逐项比较已有几何与样式状态，省去每帧重复的字符串键和临时索引数组；位置、颜色、方向、选中与缩放仍读取当前值。完整刷新中的对象统计改为一遍计数。
- 批量添加同级主题一次合并连线顺序，保留原有主题顺序、校验和自动布局；Canvas 导出按需复用端点查找，避免长连线列表反复扫描节点。
- 编辑尺寸测量在新草稿真正开始测量时及时取消旧任务，避免旧 Markdown 渲染或公式排版阻塞当前输入；同一稿件继续共享任务，保留输入防抖和关闭清理。
- 普通静态段落的等效预览复用最近一次成功测量；外观、字体、尺寸、挂载位置变化重新测量，动态嵌入、图片与富 Markdown 沿用原生渲染路径。

## 1.0.12

- 拖动中仅在连线或网格落点真正需要时构建白板几何投影，空连线场景仍清理过期连线与端点；节点重排后修正已验证的目标位置，后续帧继续读取实时对象。
- 连线移动跳过未变化的选中与聚焦 CSS 状态调用；样式、主题、批量选择及聚焦转换仍及时更新。
- 折叠/展开子节点和批量选区展开共用轻量父子关系工厂，省去无关的全板可见性与分组几何计算；保持逐层展开、锁定、循环守卫及移动语义。
- 白板搜索将正文与各实例标题分开索引，同一长文只归一化一次，单次查询共享正文词匹配；保留每个引用的标题、位置、筛选、摘要及跳转。元数据仅在同次重建内复用，刷新立即读取新内容。
- 修复快速切换或关闭白板后，迟到加载结果重新挂载旧会话、覆盖新页面或遗留监听的问题；旧加载与卸载回调只清理自己的会话。
- 修复保存过程中收到外部修改通知却未复核的问题：等待保存队列结束后合并读取，保持写入前冲突保护和恢复草稿机制；自身写入通知不触发额外写回。

## 1.0.11

- 白板平移和缩放时跳过空编辑目标的全板查找，仅检查已挂载卡片的标题编辑器；在同一次刷新中复用检查结果，保留离屏草稿、绘制顺序和实时折叠状态。
- 按需计算连线父子拓扑：可见卡片复用且无需折叠控制更新时，不再重复构建关系索引；新节点入窗、详情级别和折叠变化仍实时更新。
- 整理布局的预览和应用在各自操作内复用折叠移动单元，减少重复扫描；保持预览过期、锁定、隐藏子节点和分组包含关系的写入前校验。
- PDF 卡片预览支持各阶段即时取消和 15 秒总等待预算，超时可重试或打开原生阅读器；后台工作线程无响应时不再占住后续缩略图队列，失败画布及时释放，共享文档仍按租约复用。
- 修复 PDF 工作线程同步抛错时中断其他文档清理，以及普通笔记的搜索/关联弹窗关闭异常时遗留工具栏监听与界面的问题。
- Markdown 工具栏仅在状态实际变化时更新关联笔记按钮属性，减少连续调整选区期间的重复 DOM 写入。

## 1.0.10

- 普通笔记的 Markdown 工具栏按原生编辑器的不可变文档身份复用只读正文；移动光标和改变选区不再重复读取整篇长文，编辑、撤销、切换和卸载及时失效，格式化与冲突检查仍读取实时内容。
- 框选先做几何预检，空白和零面积选择跳过无关的折叠关系计算；保持分组全包含、折叠显示尺寸、隐藏节点、Shift 累加与筛选行为。
- 重接连线复用经验证的边位置，仍逐帧读取当前边与样式；长文本目标提示先截短再解析，减少持续拖动时的扫描与字符串开销。
- 分组移动预览在单次操作内共享节点和空间索引，保留原来的折叠分支完整性检查、首个冲突提前拒绝和锁定规则；后续操作重新建立索引。
- 文本框的 Markdown 预览改用已挂载的原生渲染容器，并保留实际根节点，修复原生后处理器无法及时完成或根部滚动、方向与事件丢失的问题；失败恢复原文，取消隔离迟到结果，替换时保留引用徽标及其事件。

## 1.0.9

- 思维导图自动重排检测共用事务内的父子索引，减少无关的分组折叠、空间包含和兄弟顺序扫描；保持手动位置、锁定、混合分组及撤销行为。
- 网格拖动时，落点提示与连线共用本帧的显示数据，减少大量节点的重复投影；落点不变时跳过重复文字、可见性及相同样式写入，保留小数缩放精度。
- 保存队列合并重复的“保存中”状态通知，减少多个视图的无效刷新；仍逐次保留内容更新、最终保存确认和冲突恢复。
- 卡片编辑的自动尺寸测量增加一秒总预算、关闭取消、原生公式排版等待及独立窗口计时器；异常初始化和过期结果均清理，避免新草稿长期排队或被旧尺寸覆盖。
- 文本与卡片的每次尺寸测量独立释放取消信号，避免在长时间打开的编辑器内累积异步回调。

## 1.0.8

- 修复后台标签页中的卡片被测为 2 像素宽、触发尺寸校验异常的问题；隐藏时暂缓测量，重新显示后按当前内容补做自适应，并在写入前过滤低于白板最小尺寸的结果。
- 白板刷新在同一帧内共用父子关系与折叠可见性计算，减少画面、连线、内容定位和缩略图的重复扫描；编辑草稿和拖动布局分别计算，避免旧几何影响连线。
- 笔记卡片预览补充取消与超时处理：移出画面、切换白板或渲染器长时间无响应时释放预览队列，避免后续卡片一直等待。
- 每次笔记预览使用独立的渲染容器；超时或销毁后的迟到结果不会覆盖重试内容，保留 Mermaid 图表、表格滚动、来源、只读任务、自适应尺寸及原位编辑。

## 1.0.7

- 重构选中对象工具栏：Markdown、文字、背景、边框分类就近切换，按卡片、文本、分组及媒体对象显示适用控件，保留单行悬浮与窄窗滚动。
- Markdown 工具栏调整常用顺序，下划线、删除线、代码和缩进等收进更多格式，保留全部格式能力；普通笔记和白板使用同一套布局。
- 白板背景合并为显示当前状态的单一入口，集中切换点阵、网格、纯色、纸张与图片，并直达纸张和背景图片设置。
- 分类切换保留原位编辑与选区，外观偏好只保留在当前视图；加强过期选区、锁定、输入法组合与保存中的回调保护。

## 1.0.6

- 分组框增加背景色、透明样式与任意自定义背景色，选中一个或多个分组即可在顶部外观工具栏修改。
- 增加分组标题分割线，可选实线、虚线或点线，沿用分组边框颜色与粗细；折叠后保留背景，展开恢复分割线。
- 分组外观支持保存、撤销重做与样式复制，批量修改分组不影响内部笔记；旧白板保留原有默认外观。
- 加强工具栏对过期选择、锁定对象和无效选项的保护，修复分组默认边框线型的显示与折叠后刷新。

## 1.0.5

- 单条与批量连线共用紧凑外观工具栏，统一路径、箭头、线型和颜色控件；关系说明、跳转端点与全板路径操作分区排列，适配窄窗口滚动。
- “更多白板工具”新增本次打开白板期间最近使用的 3 项工具，继续支持搜索与键盘选择，隐藏或禁用的操作不会被快捷入口绕过。
- 修复旧连线控件在切换选择、删除连线或锁定端点后仍可能修改内容的问题；锁定、解锁和折叠状态变化及时更新工具栏。
- 优化无折叠白板的批量连线筛选，避免重复构建分支可见性索引；保留折叠、锁定及撤销保护。

## 1.0.4

- 顶部外观工具栏整理为卡片、文字和边框三组，紧凑模式用图标与当前值减少重复标签，保留单行操作、原生选择器及舒适模式。
- 侧栏统一搜索、导航与树形列表的间距，加大展开按钮的点击范围，改善窄栏中的标题空间和选中层级。
- 底部缩放区新增“聚焦所选”快捷按钮，有选择时出现；保留原有视角历史和编辑草稿。
- 状态摘要仅在变化时更新，减少重复 DOM 写入和读屏播报；修复从右到左布局中工具栏箭头滚动方向与端点禁用状态错误。

## 1.0.3

- 分组可作为文本、笔记、图片、PDF 及子白板的父级或子级；折叠、逐层展开、全部展开保留分组内容及独立折叠状态。
- 分组标题直接显示“内容”和“子节点”操作；子节点按钮常驻并显示数量，就近菜单可逐层或全部展开、转换后续连线，减少右键查找和悬停丢失。
- 校验包含关系与父子连线组合的循环、单父级和锁定限制；折叠后的普通父节点移动时携带子分组及材料，保护未保存编辑，支持撤销。
- 含分组的混合树保持现有位置；自动主题排版不再移动分组而遗留内部内容，手动主题排版提示改用分组布局。
- 新建表格默认透明；表头、行和单元格均沿用白板或自选卡片底色，保留无边框样式和原生编辑的选择反馈。

## 1.0.2

- 整理侧栏、创作工具栏、悬浮编辑栏与底部控件的间距和层级，统一紧凑尺寸与轻量边框，继续跟随 Obsidian 字体和主题。
- “更多白板工具”支持即时搜索、方向键选择、Enter 执行与 Esc 清空/关闭；搜索栏固定，工具列表独立滚动，减少短窗口中的遮挡。
- Markdown 编辑栏合并重复标题入口，保留全部六级标题；外观切换固定在工具序列开头，按 Esc 可回到原位编辑并保留草稿。
- 白板与普通笔记的编辑工具栏支持滚轮浏览超出宽度的工具；方向键只滚动工具栏，不再带动外层笔记与白板视图，保留原生选择框及缩放手势。
- 修复嵌套 Markdown 工具组的键盘导航范围及中文输入法与工具搜索的快捷键冲突。

## 1.0.1

- 文本框改用 Obsidian 原生 Markdown 渲染与原位实时预览，支持标题、列表、引用、提示块、代码、链接、行内公式和独立公式；保留原生正文字体与文本样式。
- 新增侧边“表格”入口和空白处右键“在此添加表格”；生成三列表格并选中首个表头，保持当前视角。文本与笔记的编辑工具栏支持表格和独立公式插入。
- 白板内的表格使用无边框样式，文本、笔记卡片和原位编辑统一通过留白与轻微表头底色区分内容。
- 自适应尺寸改为测量实际渲染的 Markdown，包括公式、表格和来源符号；编辑时合并测量请求，旧草稿与关闭后的异步结果不会覆盖当前尺寸。
- 编辑中为 Markdown 语法和原生表格临时扩展显示高度，保存后恢复渲染所需尺寸；失效或超时的预览及时释放渲染队列。
- 窄文本框中的表格、代码块和公式可以独立滚动，避免滚动内容时误移动白板；带 Ctrl / Cmd 的缩放操作继续交给白板。
- 思维导图编辑表格、列表、公式或代码时保留 Markdown 的 Enter / Tab 行为，单行普通主题仍可连续创建同级和子主题。
- 文本框中的相对链接使用所在白板路径解析；阅读状态的任务复选框只读，双击进入编辑后修改，避免误写白板源文件。

## 1.0.0

- 新增可自定义纸张背景：米黄、纯白、象牙白、牛皮纸、再生纸和自选纸色，提供实时预览与 0–100% 纹理强度；静态细颗粒与短纤维保持屏幕尺寸，不影响平移、缩放和网格吸附。
- 新增本地背景图片设置：PNG、JPEG、WebP、GIF，可替换、移除，选择填满、完整显示或平铺，调节透明度；应用前只预览，图片复制到本库插件目录并按内容复用。

- 分类整理支持生成真实命名分组框，可按对象类型、颜色、阅读状态或连通关系组织材料；预览包含折叠后代边界，应用后可一次撤销。
- 新增个人布局预设：保存、选择、覆盖、重命名和删除常用排版参数，跨白板复用，默认保持当前视角。
- 新增“移入已有分组”：批量移动卡片、文本、图片及分组，预览目标扩框；保持相对位置和连线，拒绝锁定、循环包含、过期预览与吞入无关对象的移动。
- 侧栏大纲升级为真实分组层级，支持收起/展开导航、显示后代数量与搜索时保留父级路径；导航收起不改变白板内容的折叠状态。
- 新增常用视角管理器：搜索、位置示意、重命名、更新位置、排序、删除与快速定位，管理操作纳入白板撤销。
- 重整顶部工作区入口、侧栏层次与底部操作区；编辑栏保留原位，次要工作区操作集中到菜单，窄分屏减少挤压。
- 新增固定于屏幕的白板起始页，提供文本、已有笔记和导图模板入口，平移缩放时不重建或缩放欢迎内容。
- 整理前安全保存正在编辑的内容，关闭或切换白板时关闭所属弹窗并取消过时的打开请求。
- 保留原生正文字体、透明卡片、独立日历样式隔离、新建对象原位编辑和已有输入自定义。

## 0.98.31

- 在折叠分组覆盖的范围内新建文本或卡片时展开所属祖先，避免退出编辑后新对象被隐藏；同时保持白板平移和缩放不变。

## 0.98.30

- 新建文本、卡片及思维导图主题后直接原位编辑，保持当前白板平移与缩放，不再自动以新对象为中心跳转或放大。
- 保留即将编辑的节点，避免视口边缘新建主题被虚拟化提前移除；显式定位对象和编辑已有卡片继续使用原有导航行为。

## 0.98.29

- 双击白板空白处直接创建文本框并进入编辑，位置跟随鼠标并正确换算平移和缩放。
- 仅响应两次没有拖动的空白点击；拖动、框选、连接端口或操作已有对象后不会误建文本。已有草稿先安全保存，冲突或切换白板时不创建重复对象。

## 0.98.28

- 文本框支持折叠与展开，保留完整原文及原有尺寸；公式使用 Obsidian 原生 LaTeX 渲染，支持行内 `$...$` 和独立 `$$...$$`，完成渲染后再自适应，限制并发并取消过时的渲染。
- 分组支持连接后设为父子分支，分别控制组内内容与后代分组的折叠；收起后拖动会带上后代及其内容，继续遵守锁定、单一父组与循环关系校验。
- 思维导图增加向上布局和向上组织图预设，导入大纲、添加子主题、折叠展开及自动排版保持相应方向。
- 修复折叠文本套用自动模板时尺寸校验失败，以及导入树继续添加节点后方向被白板默认布局覆盖的问题。
- 修复插件重载时样式尚未加载便提前测量卡片的问题：样式实际就绪后再自动适应，避免笔记卡片尺寸突然缩小。

## 0.98.27

- 白板搜索、切换侧栏或关闭页面后及时停止过时的白板关系扫描，避免继续读取无用结果；嵌套关系校验仍完整执行。
- 修复自适应测量恢复原尺寸后仍应用旧待处理尺寸的问题，避免字体加载或连续测量后卡片突然被撑大。
- 修复查找或关联笔记弹窗关闭异常时阻断编辑器清理、并把成功保存误报为失败的问题；其他资源仍逐项释放。

## 0.98.26

- 可见卡片的预览优先级和分组层级改用稳定分桶，减少平移、缩放时的重复排序；选中优先、预览数量及对象叠放顺序保持一致。
- 编辑文本自适应时仅写入发生变化的位置和尺寸，减少重复样式写入，同时保留原生编辑器尺寸同步。
- 没有连线时跳过连线图层的节点索引构建，并及时移除旧连线；重新添加连线时正常恢复。

## 0.98.25

- 保存笔记及更新其元数据时，按侧栏当前页面刷新：资料库和任务继续同步，白板树与大纲跳过无关正文更新；新建、删除、重命名及白板结构变化仍及时刷新。
- 同一笔记被多张卡片引用时，在一次白板渲染中共用标签与属性读取结果；后续刷新重新读取当前文件状态，保留删除、重新关联和属性更新的同步。
- 编辑器切换多光标选区时不再递归发送重复选区通知；保存、组字和正文变化仍更新状态及格式工具栏。

## 0.98.24

- 平移和缩放时，已挂载且预览级别不变的卡片跳过重复的子节点候选扫描；新内容进入视野、切换详细预览及完整刷新时仍重新计算。
- 未单独选中连线时跳过端点查找，保留批量连线高亮与取消选择后的端点清理，减少大白板每帧重复遍历。
- 缩略图仅更新真正变化的视口属性，并移除无用的选区排序；侧栏宽度、缩放、视角恢复及点击定位继续使用当前几何。

## 0.98.23

- 固定尺寸的 Markdown 笔记卡片调整大小时保留现有正文预览和组件，让正文直接随宽度重排，减少重复读取与预览闪动。
- 连续调整大小、撤销重做、折叠展开仍使用最新尺寸；自动适应、锁定、正文及来源变化继续校验并更新预览，防止旧异步结果覆盖新状态。

## 0.98.22

- 笔记、文本、图片和 PDF 卡片修改颜色、透明度及边框线型时直接更新外观，保留已有预览与组件，减少重复加载和预览闪动。
- 已有卡片及标题编辑中的卡片即时同步边框颜色和文字颜色，撤销、重做后也使用当前颜色。
- 尺寸、线宽、字体、正文、文件、PDF 页码、锁定和折叠变化继续重新校验预览；纯外观修改保留仍有效的自适应测量，失效测量继续拒绝应用。

## 0.98.21

- 框选时仅更新选中状态真正变化的卡片、连线和大纲行，减少连续扩大选区时的重复样式更新；保留批量连线范围与锁定校验。
- 大白板移到内容之外时，“回到内容”按钮每次刷新只读取一次画布宽高，避免按卡片数量重复读取布局。
- 原生 Markdown 草稿按不可变文档复用正文读取；选区移动和多个界面组件读取同一份正文时避免重复展开全文。输入、撤销重做、编辑器替换及关闭均重新校验或释放缓存。

## 0.98.20

- 白板卡片定位采用差量样式更新：拖动和视口刷新只写入真正变化的位置、大小与外观，保留透明卡片、字体、边框和编辑中尺寸。
- 连线标签在文字不变时复用已测量宽度与 SVG 元素；拖动端点只更新几何，标签修改、撤销及离屏重建仍使用最新内容。
- 批量格式工具栏在同一次渲染中复用连线扫描结果，减少大选区重复扫描；应用操作时仍重新校验锁定、重连和选区。
- 连续 Markdown 格式操作在编辑器已经聚焦时减少一次全文和选区读取；切换窗格或实际聚焦后继续校验内容，避免使用过期选区。

## 0.98.19

- 白板拖动、调整大小、框选和连线在松手时只计算最终位置，减少重复预览；保留快速拖出再返回时的手势判断，避免误触菜单或添加子主题。
- 其他触点松开或取消时，不再提前消费当前拖动的更新帧，保持多指与鼠标事件互不干扰。
- 白板搜索刷新及正文索引完成后，保留“复制链接 / 右侧打开”等行内按钮焦点；对象移除时回到搜索框。
- 搜索分页复用已生成的短摘要；关键词、筛选或正文索引变化时重新计算，减少长笔记的重复处理。
- 笔记查找替换复用经过内容校验的匹配结果，逐次替换合并为一次搜索与预览刷新；保留原生撤销、中文输入法和编辑冲突保护。
- 修复替换触发窗口关闭后仍保留全文快照、重新聚焦已关闭窗口的问题。

## 0.98.18

- 重整白板内容搜索面板：突出标题、分组和正文摘要，固定搜索与底部操作区域，结果单独滚动，兼容窄窗口及明暗主题。
- 搜索支持一键清除关键词与筛选，以及 Cmd / Ctrl + Enter 在右侧打开笔记；资料库列表增加直接在右侧打开笔记的按钮。
- 卡片库和大纲增加清除筛选入口，空结果可一键恢复；清除后保留排序偏好并回到搜索框。
- 搜索结果方向键导航复用当前结果，避免每次重建整个列表；完善输入法、分页与异步打开的交互保护。
- 修复资料库刷新时预览按钮失去键盘焦点的问题，按笔记路径恢复原行焦点与滚动位置。

## 0.98.17

- 统一侧栏卡片列表、筛选栏与空状态的间距和层级，减轻重复边框与色块，兼容窄侧栏及明暗主题。
- 白板操作面板加入“仅可用”筛选、结果数量与清除筛选入口，改善分类、搜索、键盘焦点和禁用状态的呈现。
- 侧栏搜索可用方向键进入结果，结果列表支持上下移动与 Esc 返回搜索；保留原有打开、定位和添加引用操作。
- 修复中文输入法确认候选词时误执行白板操作的问题，保留搜索框 Home / End 与系统快捷键；防止命令重复执行。
- 每次侧栏刷新只建立一次笔记引用索引；操作搜索复用索引，方向键只更新前后两行，减少重复扫描与样式写入。

## 0.98.16

- 文本卡片支持顶部工具栏的预设底色、自定义颜色与透明样式，可与笔记卡片批量修改或复制外观。
- 文本颜色保存、重载、撤销和缩略图同步，保持既有文字、边框、尺寸与编辑逻辑。

## 0.98.15

- 新增“鼠标与键盘”设置页：左键、右键和中键可分别选择平移、框选或不操作，提供默认、左键框选、触控板三种方案，以及滚轮方向、平移速度、缩放中心、灵敏度和拖动防误触距离。支持独立恢复默认。全部说明使用简体中文。
- 新增 22 个白板命令，可在 Obsidian 原生快捷键设置中绑定，涵盖新建、撤销重做、分组、副本、移除、思维导图主题、搜索、阅读及视角操作。增加方向键微调步长和删除键开关；编辑文字时不抢占按键，保留思维导图结构操作。
- 分组框支持折叠/展开、右键操作与快捷命令。保留逻辑边界和组内位置，支持嵌套分组、撤销及搜索定位自动展开。
- 顶部格式工具栏统一为紧凑浮层，溢出时显示左右导航，窄窗格保留图标与数值；新增复制/粘贴外观入口。
- 改进右键拖动取消和菜单抑制、跨白板外观粘贴状态同步，避免折叠隐藏未完成的编辑；锁定内容约束也应用于分组对齐。

## 0.98.14

- 简化侧栏和白板工具的重复分隔，统一图标、菜单行高与键盘焦点；窄侧栏长标签自动截断。
- 普通白板的笔记卡片和文本支持 Enter 或 F2 就地编辑（思维导图保留 Enter 新建同级主题），保留输入法、锁定、暂停写入及连线操作保护。
- 点击底部缩放比例，可直接聚焦所选、适应全部或回到 100%；切换白板后旧菜单不会影响新白板。
- 格式工具栏刷新时保持横向滚动和控件焦点，避免修改样式后跳回最左侧。
- 子节点候选仅收集当前可见对象，批量转换减少临时集合与重复扫描；仍在一次事务中验证父子关系并支持撤销。

## 0.98.13

- 普通单向连接的父卡片旁新增“设为子节点并折叠”按钮；右键卡片也可直接操作，无需先选中细连线。
- 一次操作建立直接子节点关系并折叠，沿用加减号逐层展开；转换与折叠合并为一次撤销，保留原布局和连线样式。
- 转换前验证循环、多个父节点和锁定状态；不会隐藏正在编辑的子卡片，不自动转换双向或无箭头关联线。
- 按白板一次建立候选连线索引，避免逐卡片重复扫描连线。

## 0.98.12

- 收紧侧栏收集入口、快捷导航、搜索与白板列表的间距；统一对齐，减少顶部占位，选中行采用轻底色与细侧标。
- 统一白板侧边工具、更多菜单和顶部操作的尺寸；编辑格式栏更加紧凑，窄白板提前压缩底部控件文字，为标题和画布保留空间。
- 保持 Obsidian 字体、主题与透明卡片样式，保留现有卡片尺寸、拖拽、缩放和折叠逻辑。
- 发布后增加匿名版本查询和三个安装文件逐字节下载校验，检测“附件已上传但版本接口返回空列表”的安装异常。

## 0.98.11

- 为白板 JSON、保存设置、布局快照和可选 Obsidian 内部接口补充输入验证，降低无效数据导致运行时错误的风险。
- 清理编辑器、PDF、搜索与主模块的不安全类型访问和未使用代码；定时器优先绑定实际所属窗口，保留中文输入、撤销与源码编辑回退行为。
- 移除已经失效的重复样式声明，减少 !important 强制覆盖；保持现有明暗主题和透明卡片的计算样式。
- 新增英文说明、数据访问说明和贡献指南；发布改为 GitHub Actions 从标签构建并提供运行文件的构建来源证明。
- 发布附件使用 Obsidian 标准的 main.js、manifest.json、styles.css；本地仍可打包 ZIP。
- 包含 0.98.10 的卡片右下角缩放手柄与分支折叠按钮分离修复。

## 0.98.10

- 修复短卡片的分支折叠按钮遮住右下角手柄、导致拖动无法调整大小的问题；将折叠入口移到卡片右侧外部，与连线端口分开。
- 扩大调整大小手柄的命中范围，提高其层级，避免被卡片预览和附件控件遮挡。
- 白板缩小后的简略卡片也保留尺寸调整手柄，继续使用轻量预览。

## 0.98.9

- 子白板入口支持折叠为标题栏，通过卡片按钮、右键菜单和大纲恢复原大小；保存重载与撤销重做保留折叠状态。
- 折叠子白板时不加载缩略预览，保留进入白板的入口，兼容锁定对象和缺失文件。
- 验证父子分支折叠、逐层展开、全部展开及连线隐藏，补充回归覆盖。
- 修复折叠后残留编辑中子节点的边界问题：将要隐藏未完成的正文或标题编辑时暂停折叠，保留草稿和原布局。

## 0.98.8

- 空白处左键拖动画布、右键拖动框选；右键单击保留菜单。框选支持 Shift 累加，拖动完成后抑制同次菜单。
- 修复 SVG 预览和连线端点直接使用 aria-label 触发 Obsidian 原生提示框错误的问题，保留无障碍名称。

- 整理白板窗口统一参数面板、预览和底部操作的层级；窄矮窗口改为内容区滚动，保持应用与取消操作可见。
- 分组预览采用统一缩略图、两行标题和底部操作区，优化搜索、筛选、长标题与窄窗排列。
- 修复思维导图工作台最小高度冲突，底部操作保持在窗口内，工具页与预览使用剩余空间。
- 修复深色主题下导图模板预览的白底浅字问题；独立 SVG 导出继续保留原有配色。

## 0.98.7

- 侧栏快捷入口改为统一的轻量工具区，主导航用精细底线区分当前页面，白板列表增加短侧标和层级间距。
- 顶部格式栏减少重复色块，以字段分组、悬停和聚焦反馈表达层次，保持单行悬浮和横向滚动。
- 更多白板工具统一图标列和行距，分组标题在滚动时保持可见；底部画布背景操作增加分区与键盘聚焦提示。
- 原生白板标题栏简化入口底色，统一历史、状态与工作区操作的间距。

## 0.98.6

- 重新整理侧栏快捷入口、搜索与白板列表的视觉层级，统一对齐、选中状态和窄栏间距。
- 顶部格式栏采用紧凑字段分区，恢复被旧响应式样式隐藏的标签，继续保持单行悬浮与横向滚动。
- 修复创作工具栏分隔线不显示；选择、创作、组织和更多工具的分区更清楚。
- 底部画布控制在窄窗压缩文字，极窄窗采用明确的两行布局，避免与缩放控件挤占。

## 0.98.5

- 空白处按住左键拖动即可框选；Shift 累加选择，空格加左键或中键平移。取消框选恢复之前的选择。
- 多选后可在顶部切换“对象 / 连线”，统一修改对象样式，或批量修改连线路径、箭头、虚实线与颜色。
- 默认仅修改所选对象之间的连线，可显式切换“所有相连”；跳过锁定、隐藏或已删除的端点，防止旧工具栏误改重接后的连线。
- 批量目标连线高亮，每次修改作为一次撤销操作；框选期间不反复重建格式工具栏，沿用按帧合并的指针更新。

## 0.98.4

- 整理左侧快捷入口：空间总览、笔记摘录、整理白板和分组预览合并为两列工具区，减少重复边框，统一按钮与文字对齐。
- 优化搜索框、白板树行高和窄侧栏间距，保持原有导航、收藏、整理和分组入口。
- 减淡网格与点阵，画布底色跟随 Obsidian 主题；吸附状态保留颜色区分，并兼顾高对比度偏好。
- 顶部格式选择增加清晰的控件边界，统一悬浮工具栏圆角；保留单行滚动及原有编辑、媒体尺寸和连线逻辑。

## 0.98.3

- 修复 Obsidian 原生搜索结果打开索引 Markdown 而不是白板的问题；直接在搜索结果标签页打开实际白板。
- 点击白板内容命中项时定位对应对象；标题命中打开整张白板。保留普通 Markdown 笔记的原生打开行为。
- 对手动修改的索引、未保存编辑、已删除白板、快速切换和插件卸载增加保护，避免误跳转或覆盖编辑。

## 0.98.2

- 修复图片与 PDF 内容比外层卡片小、选中框和连线端点远离实际内容的问题。按媒体原始比例更新实际节点尺寸，不再仅隐藏边框。
- 删除图片插入时额外的 42 像素标题占位；PDF 按当前页尺寸适配，切换横竖页保留选定宽度。
- 图片、PDF 拖动缩放默认保持比例；异步测量沿用过期检查、锁定与折叠保护，避免覆盖用户正在进行的拖拽。

## 0.98.1

- 图片卡片移除文件名栏、底色和装饰边框，完整展示图片，不裁切内容。
- PDF 展开时只显示页面，翻页和折叠按钮在悬停或键盘聚焦时浮现；保留折叠状态下的文件标识及快捷键。
- 侧边“更多白板工具”增加“连线统一为直线”；选中连线后也可将当前路径应用到全部连线。
- 当前白板后续新连线、导图分支及导入连线沿用统一路径；支持撤销，并保留颜色、箭头、说明和关系结构。

## 0.98.0

- 增加 Obsidian 原生搜索索引：白板文字、标题、分组和连线说明支持搜索，并通过深链接定位节点。增量同步、内容校验与覆盖保护保留手动修改。
- PDF 卡片支持折叠、恢复尺寸和页码；选中卡片后可使用 PageUp / PageDown / Home / End 翻页。
- PDF 文档短期复用，限制闲置缓存和画布尺寸；取消渲染、文件更新、关闭视图和插件卸载时清理资源。
- 父子分支支持逐层展开和全部展开；普通连线可显式转换为父子分支，校验循环与多父节点。
- 新增搜索同步、PDF 生命周期、折叠和 5,000 层分支边界测试。

## 0.97.2

- 修复社区目录审核指出的静态样式设置与设置页标题问题，保留现有卡片、导图和写作布局。
- 将最低 Obsidian 版本改为已完成原生验收的 1.13.7，避免承诺未经验证的旧版兼容性。
- 修复文件列表定位时未等待延迟视图加载的问题。
- 补充英文功能与安装说明，并在 CI 中加入官方 Obsidian ESLint 检查。

## 0.97.1

- 将插件显示名称改为 `ThoughtSpace Whiteboard`，符合社区目录仅使用 Basic Latin 字符的命名规则。
- 插件 ID 保持 `thoughtspace`，沿用现有安装目录及设置。
- 此版本仅更新发布元数据和说明，白板运行代码与 0.97.0 一致。

## 0.97.0

### 连线

- 修复鼠标位于卡片内部却吸附到相邻卡片的问题；空隙中选择最近目标。
- 吸附范围按屏幕 20 px 计算，修正缩放与边角范围。
- 复用可见节点和连接期间的索引，减少重复画布测量与路径计算。
- 保留按帧合并输入、松手最终落点、重接、取消及撤销重做。

### 思维导图

- 拖线到空白处直接创建子主题、连接、排版并进入编辑。
- 增加方向键切换主题、Shift+Tab 返回父主题、F2 原位编辑。
- Tab / Enter 连续输入支持中文输入法组合输入保护。
- 新主题先测量再统一布局，避免重复整理。
- 优化草稿历史大小统计，保留 20 条 / 16 MB 上限。
- 修复相同文字的确认操作错误清除重做历史。
- 普通孤立对象保持方向键微调；连线等待状态不触发主题导航。

### 验证

1142 项自动测试通过，TypeScript 检查及构建通过。Obsidian 原生流程检查 34 项、真实鼠标/键盘检查 6 项通过。独立日历插件未包含在此发布包中。
