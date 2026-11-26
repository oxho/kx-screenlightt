# K-x屏光

K-x屏光基于 Twinkle Tray v1.17.2，Copyright (c) 2019 Xander Frangos。
上游源代码及许可见 [Twinkle Tray](https://github.com/xanderfrangos/twinkle-tray/tree/v1.17.2) 与本仓库 LICENSE。

亮度仍通过本机 DDC/CI、WMI 和原生显示模块读写。关闭上游 Google Analytics 仅影响上游使用统计。取消上游 IP 定位后，日出日落仍可使用手动设置的经纬度。更新检查改为本项目的 GitHub Releases，首版默认关闭。显示器兼容性故障排查链接仍使用上游公开文档，用户主动点击时打开浏览器。

上游 Git 历史和首轮改造记录保留在[原派生仓库](https://github.com/oxho/kx-screenlight)。当前发布仓库以改造后的源码快照初始化。

应用使用统一的屏光品牌强调色，因为原 windows-accent-colors 模块依赖当前 Windows 构建工具不再接受的实验协程。系统浅色和深色模式仍可跟随 Windows。
