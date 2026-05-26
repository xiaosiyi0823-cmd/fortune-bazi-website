# 故障排查

## PowerShell 禁止运行 npm 脚本

现象：运行 `npm`、`npx` 或脚本时提示无法加载文件，因为系统禁止运行脚本。

处理方式：

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

如果不想修改策略，也可以改用命令提示符 `cmd`，或使用：

```powershell
npm.cmd install
npm.cmd run dev
```

## npm install 依赖冲突

现象：出现 `ERESOLVE unable to resolve dependency tree`，常见原因是 React 和 Next.js 主版本不兼容。

本项目推荐版本：

- `next@14.2.16`
- `react@18.2.0`
- `react-dom@18.2.0`
- `eslint-config-next@14.2.16`
- `@types/react@18.x`
- `@types/react-dom@18.x`

处理方式：

```bash
npm install
```

如果仍冲突，可以清理旧安装结果后重装：

```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
```

临时绕过方式：

```bash
npm install --legacy-peer-deps
```

## next 不是内部或外部命令

现象：运行 `npm run dev` 时提示找不到 `next`。

原因通常是依赖没有安装成功，`node_modules/.bin/next` 不存在。

处理方式：

```bash
npm install
npm run dev
```

不要直接运行 `next dev`，优先使用 `npm run dev`。

## 找不到 package.json

现象：提示 `ENOENT: no such file or directory, open 'package.json'`。

原因是当前终端目录不是项目根目录。

处理方式：先进入包含 `package.json` 的项目目录，再运行安装命令。

```powershell
cd C:\Users\ADMIN\Documents\Codex\2026-05-26\codex-1-2-3-4-5
npm install
```

## Node/npm 未安装

现象：提示 `node` 或 `npm` 不是可识别命令。

处理方式：

1. 安装 Node.js LTS 版本。
2. 重新打开终端。
3. 检查版本：

```bash
node --version
npm --version
```

## 本地启动后页面空白或报错

常见排查顺序：

1. 查看终端是否有编译错误。
2. 查看浏览器控制台是否有运行时错误。
3. 确认 `npm install` 已成功完成。
4. 确认访问的是 `npm run dev` 输出的地址。
5. 如果涉及本地缓存，尝试清空浏览器 `localStorage` 后刷新。
6. 如果刚改过依赖，重启 dev server。

本项目中 `localStorage` 只在客户端组件和 `useEffect`/事件处理里访问，服务端渲染阶段不会读取浏览器对象。
