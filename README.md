# 饮食记录 · 离线版

不依赖云、Tailscale 或任何服务器账号。Mac、iPhone、iPad 各自在本机记录，换设备时用「设置 → 数据」导出同步文件，AirDrop 后导入合并。

## Mac

1. 在 [Releases](https://github.com/TerryShao19/diet-record-offline/releases/latest) 下载 `DietRecord-Offline-1.1.1.dmg`（安装后显示为「饮食记录 离线版」）。
2. 打开 DMG，把「饮食记录 离线版」拖进「应用程序」。
3. 双击运行；它会启动本机服务并打开浏览器。应用只监听 `127.0.0.1:8785`，不开放局域网。
4. 数据保存在 `~/Library/Application Support/DietRecord/diet-record.sqlite3`，退出应用后仍然保留。

Mac 应用需要系统自带或自行安装的 Python 3.9+。应用本身不含 Python 运行时。

如果从 GitHub 下载后提示“无法验证开发者”，在 Finder 里右键应用 →「打开」即可；本机已经安装的版本不受影响。

## 外观

「设置 → 外观」内置 5 种界面风格：Apple、经典、Notion、Airbnb、Linear。每种风格都支持浅色、深色和跟随系统，切换后立即生效并自动保存。

## iPhone / iPad

macOS 的 `.app` / `.dmg` 不能在 iOS 上安装。iPhone、iPad 使用同一个仓库的本地网页版：

1. Safari 打开 <https://terryshao19.github.io/diet-record-offline/>。
2. 首次加载完成后，点「分享 → 添加到主屏幕」，名称是「饮食记录 离线版」。
3. 之后即使 GitHub 打不开、Mac 关机或没有网络，也能从主屏幕直接打开。
4. 数据只保存在 Safari 本机存储，不会上传。

更新后重新打开主屏幕图标即可加载新版本；若仍显示旧界面，在 Safari 打开上述地址下拉刷新一次，再回到主屏幕打开。

不要清理 Safari 的网站数据，也不要先删除主屏幕图标再从新地址安装，否则本机数据会丢失。建议每周在「设置 → 数据」导出一次备份。

## 两台设备同步

离线版没有「立即同步」按钮，也不会弹出同步冲突提示；修改会直接保存在本机。

- 在设备 A：「设置 → 数据 → 导出数据文件」。
- 用 AirDrop、文件或微信发到设备 B。
- 在设备 B：「选择数据文件」→ 选择「合并导入」。
- 数据文件包含食品库、饮食记录、体重、场所、套餐和目标设置；重复项会去重，较新的修改覆盖较旧的修改。
- 删除操作不会自动传播；删除后请在另一台设备也删一下，或使用「替换导入」让两边完全一致。

## 配菜

配菜是主菜的补充，例如米粉加鸡蛋、加豆干。在「食物库 → 编辑食品 → 配菜」里添加，或把食品类别设为「配菜」。

配菜只出现在编辑主菜时的配菜选择器，不会单独出现在点餐菜单、推荐或「吃一口」里；「已含在底价」的配菜会随主菜一起计入。

## 与联网版的区别

- 本仓库是**离线版**：无自动同步，不依赖 Mac 常开，不需要 Tailscale。
- 联网版在 [diet-record-online](https://github.com/TerryShao19/diet-record-online)：Mac 运行服务，iPhone/iPad 通过局域网或 Tailscale 读写同一份数据库。它需要 Mac 常开和网络工具，两者不要混用。

## 代码

- `index.html`、`app.js`、`model.js`、`storage.js`、`import.js`：前端。
- `sw.js`：缓存优先的离线启动。
- `manifest.json`、`assets/`：主屏幕图标和 PWA 配置。

更新网页后需要修改 `index.html` 和 `sw.js` 里的版本号，再上传本目录；Mac 安装包需要重新构建 DMG 并发布新 Release。
