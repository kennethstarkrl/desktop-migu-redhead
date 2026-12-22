# Desktop Migu · Redhead

[English](README.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · **简体中文**

[在 Feednom 体验](https://migu.feednom.com/zh/) · [下载 Windows x64 版](https://migu.feednom.com/downloads/Desktop-Migu-Redhead-Windows-x64.zip) · [SHA-256](https://migu.feednom.com/downloads/Desktop-Migu-Redhead-Windows-x64.zip.sha256)

<img align="right" src="web/public/images/still.png" alt="坐着的 Fufu" width="160">

**Fufu** 是一只会抓住鼠标荡秋千，也会坐在窗口上的 3D 桌面宠物。
这是一个使用 Rust 和 wgpu 制作的初音未来非官方粉丝项目。

试着左右快速晃动鼠标两三次。Fufu 会跑来用双手抓住鼠标，请缓缓地带她荡秋千。要是晃得太猛让她闹别扭了，就轻轻摸摸她的头吧。

## 使用红发版

先退出正在运行的应用，解压 ZIP，然后打开 `Desktop Migu - Redhead.exe`。此版本未经签名，需要 Windows 10 或 11（x64）和 DirectX 12。macOS 和 Linux 用户可以从源码构建。

从系统托盘打开官方网站即可下载最新的 ZIP。应用通过[此分支的发布页面](https://github.com/kennethstarkrl/desktop-migu-redhead/releases)检查更新。

## 和 Fufu 一起玩

| 想做什么 | 试试这样做 |
| --- | --- |
| 呼唤朋友 | 应用运行时，每再打开一次，就会多出现一只 Fufu。同一屏幕上挨着休息的 Fufu 偶尔会互相挥手。 |
| 一次送走一只 | 只有两只或更多 Fufu 时，托盘中才会出现 **送走一个**。点击后会从最后呼唤的 Fufu 开始回家。点击 **退出 Fufu** 会让所有 Fufu 回家。 |
| 荡秋千 | 晃动鼠标呼唤她，等她抓住后左右移动。点击即可让她松手。 |
| 移到其他显示器 | 抱起 Fufu 并拖到目标显示器。即使她抓着鼠标也可以跨越显示器。 |
| 坐到窗口上 | 当脚高于窗口上边缘时放下她。移动窗口时她也会跟着移动。 |
| 更改大小 | 点击菜单栏或托盘中的 Fufu 图标，在 **设置 → 大小** 中选择 50%、100%、150% 或 200%。 |
| 登录时自动启动 | 勾选 **设置 → 登录时自动启动**。取消勾选后，下次登录起不会自动启动。 |
| 哄她开心 | 在头顶上方短距离来回移动鼠标抚摸她。 |
| 关闭声音或退出 | 点击 Fufu 图标，在 **设置 → 音效** 中关闭声音，或选择 **退出 Fufu**。 |

在 macOS、Windows 和 X11 中，Fufu 会从主显示器开始。拔掉正在使用的显示器时，她会回到仍然可用的显示器。在 Wayland 中，她会在合成器指定的显示器上运行。

托盘图标只有一个，大小和音效设置由所有 Fufu 共享。完全退出应用后再次打开时，会从一只 Fufu 开始。选择的大小会在下次启动后保留。教程中会以默认大小显示，避免遮挡说明。在窗口模式下，可用 `S` 键依次切换四种大小。

自动启动仅适用于当前用户，默认关闭。在 Linux 中，它使用与安装选项 `--autostart` 相同的 XDG 自动启动项。无法从托盘中移除直接添加到合成器配置的启动命令。

在桌面模式中，应用会读取鼠标位置以及窗口的位置和堆叠顺序。它不会截取窗口内容，也不会保存窗口标题。行为判断和声音播放都在设备上完成。

## 从源码构建

安装 [Rust 和 Cargo](https://rustup.rs/)，然后在项目根目录中运行。模型和 154 段语音会被包含在可执行文件中。

```sh
cargo run --release --locked
```

若只想在窗口中玩，请在命令末尾添加 `-- --windowed`。若要再次查看教程，请添加 `-- --tutorial`。可使用 `cargo test --release --locked` 运行测试。

| 环境 | 运行要求 |
| --- | --- |
| macOS | 发布脚本会为当前 Mac 的架构构建。 |
| Windows | 桌面模式需要 DirectX 12。 |
| Linux | 需要 ALSA 以及 Wayland/X11 开发库。请参阅下面的 Fedora 安装说明。 |

### 在 Fedora 上运行

在 Fedora 上，先使用 [rustup](https://rustup.rs/) 安装 Rust 1.90 或更高版本，再安装以下软件包。

```sh
sudo dnf install gcc pkgconf-pkg-config alsa-lib-devel wayland-devel \
  libxkbcommon-devel libX11-devel
sudo dnf install mesa-vulkan-drivers vulkan-loader pipewire-alsa
```

接着在仓库根目录构建，并安装到当前用户账户。

```sh
cargo build --release --locked
tools/install-linux.sh --skip-build
```

从发布压缩包安装时，请先安装运行时库。

```sh
sudo dnf install libwayland-client libwayland-cursor libwayland-egl \
  libxkbcommon libX11 alsa-lib mesa-vulkan-drivers vulkan-loader pipewire-alsa
```

`tools/install-linux.sh` 会把可执行文件安装到 `~/.local/bin/migu`，并将 `.desktop` 文件和图标安装到 `~/.local/share`。使用 `--autostart` 可设置自动启动。如果单独运行 niri，可以在 `~/.config/niri/config.kdl` 中添加 `spawn-at-startup "migu"`，在 Hyprland 中可以在 `hyprland.conf` 添加 `exec-once = migu`。使用 `tools/package-linux.sh` 生成的压缩包时，可向 `./install.sh` 传入相同选项。

#### 在 Wayland 上晃动鼠标来呼唤 Fufu

在 niri 等不会提供全局鼠标位置的环境中，应用会根据鼠标或触控板的相对移动来识别晃动。Fufu 以外区域的鼠标位置是估算值，可能与实际位置有差异。点击和抚摸只会处理 Wayland 在 Fufu 上方传递的输入。

- 使用 `migu --check-input` 查看可用的指针设备。没有访问权限时，仍可在 Fufu 上方使用鼠标。
- `--input-access` 是可选项。它会以管理员权限安装 `/etc/udev/rules.d/70-migu-mouse.rules`。此规则适用于未归类为键盘的鼠标、指点杆和触控板。应用也会排除带有键盘按键的复合设备。
- 请注意 **权限范围**。systemd 的 `uaccess` 会把相关设备的读写权限授予当前活跃的用户帐户。Fufu 只会以只读方式打开设备，不过同一用户运行的其他程序也可以使用这项权限。
- 要移除规则，请先退出 Fufu，再以 `--remove-input-access` 运行安装程序。如果旧权限仍保留，请重新连接设备或重启系统，然后用 `migu --check-input` 确认。

Linux 桌面模式在不同合成器上的支持范围不同。

| 会话 | 桌面模式 |
| --- | --- |
| niri | 使用 wlr-layer-shell 覆盖层运行。通过 niri IPC 读取窗口的位置和开关状态。能够读取指针设备时，即使在空白桌面上也可以通过晃动鼠标呼唤 Fufu。 |
| Hyprland | 使用 wlr-layer-shell 覆盖层和 Hyprland IPC 读取窗口位置、全局鼠标位置和全屏状态。桌面模式完整可用。 |
| KDE Plasma 6 Wayland | 通过 KWin 脚本读取窗口位置和全局鼠标位置。脚本仅在 Fufu 运行期间启用。她会站在面板上方，桌面模式完整可用。 |
| X11 | 在带有合成器和 EWMH 窗口管理器的 X11 环境中可用。 |
| 其他 Wayland | 支持 wlr-layer-shell 时，会在面板预留区域之外的桌面上运行。若有指针设备读取权限，可以在空白桌面上通过晃动鼠标呼唤 Fufu，但无法读取窗口位置和全局鼠标位置，因此她只会在底部活动。没有 wlr-layer-shell 时会以窗口模式打开。 |

在 X11 上使用 Mesa 24.0.2 之前的软件 Vulkan 驱动 lavapipe 时，透明窗口可能无法显示，应用会自动切换到 OpenGL。这种情况下 Fedora 还需要 `mesa-libEGL` 和 `mesa-dri-drivers`。

托盘图标显示在支持 StatusNotifierItem D-Bus 的面板或 Shell 中，例如 Noctalia 和 Waybar。即使没有托盘，程序也会继续运行。

### 网页演示

网站使用 Astro 和 WebAssembly 构建。安装 Node.js 24 和 Rust 后，在仓库根目录运行。

```sh
rustup target add wasm32-unknown-unknown
cargo install wasm-bindgen-cli --version 0.2.122 --locked
npm --prefix web ci
npm --prefix web run dev
```

在 [本地网站](http://localhost:4321/) 中查看。修改 [翻译文本](web/words.json) 后，变更会应用到四种语言的网站。使用 `tools/web.sh` 可将部署文件构建到 `dist/site/`。

## 发布与部署

构建完成后，将 `Desktop-Migu-Redhead-Windows-x64.zip` 和对应的 `.zip.sha256` 文件放入 `dist/site/downloads/`，再将静态网站部署到 [Feednom](https://migu.feednom.com/zh/)。本网站独立于[原项目](https://github.com/mercen-lee/desktop-migu)的 Vercel 工作流。

### 更新签名设置

1. 准备仅用于更新的 OpenSSH Ed25519 密钥对。将公钥的一行内容 `ssh-ed25519 …` 注册为 GitHub Actions 仓库变量 `MIGU_UPDATE_PUBLIC_KEY`。构建时会将此公钥包含在应用中。
2. 在 GitHub 的 `UpdateSigning` 环境中设置审批者和允许部署的标签，然后将签名私钥注册为该环境的 `MIGU_UPDATE_SIGNING_KEY` 密钥。因为用于非交互式签名，请使用不需要输入密码的专用密钥，且不要将私钥提交到仓库。
3. 构建完成后，在 GitHub Actions 中确认标签和提交。点击 [**Review deployments**](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/review-deployments)，选中 `UpdateSigning`，再点击 **Approve and deploy**。发布工作流会在独立于构建的签名任务中，为每个压缩文件创建包含版本和文件名的签名。例如 `v1.2.3` 的 macOS 签名使用 `desktop-migu/v1.2.3/Desktop-Migu-macOS-arm64.zip`。压缩文件和 `.sig` 文件会一起发布。

没有公钥的构建只支持手动下载。用户必须手动安装第一个包含受信任公钥的构建，之后该应用才能自动更新。更换密钥时，含有旧公钥的应用无法安装由新密钥签名的文件。

## 鸣谢与许可证

设计 **Yomene** · [X](https://x.com/vocaloid_x39) · [Instagram](https://www.instagram.com/yomene_39/)

建模 **BlueCu** · [X](https://x.com/B1ue_save)

Hatsune Miku © Crypton Future Media, INC. 2007 · [Piapro Character License](https://piapro.jp/license/pcl/summary)

[MIT 许可证](LICENSE)仅适用于源代码。请参阅[鸣谢与使用说明](CREDITS.md)。
