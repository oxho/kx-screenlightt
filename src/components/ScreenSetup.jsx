import React, { useEffect, useRef, useState } from "react";

const hasBrightness = (monitor) => monitor.type === "wmi" ||
    monitor.type === "studio-display" || (monitor.type === "ddcci" && !!monitor.brightnessType);

export default function ScreenSetup({ monitors, settings }) {
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    const [original, setOriginal] = useState(null);
    const testInProgress = useRef(null);
    useEffect(() => () => {
        const pending = testInProgress.current;
        if (pending) window.updateBrightness(pending.id, pending.level);
    }, []);
    const displays = Object.values(monitors || {}).filter(monitor => monitor.id);
    const supported = displays.filter(monitor =>
        hasBrightness(monitor) && !settings?.hideDisplays?.[monitor.key] &&
        typeof monitor.brightness === "number" && Number.isFinite(monitor.brightness)
    );

    const restore = () => {
        if (!original) return;
        window.updateBrightness(original.id, original.level);
        testInProgress.current = null;
        setOriginal(null);
        setMessage("已请求恢复试调前的亮度。");
    };

    const test = (monitor) => {
        const level = monitor.brightness;
        const target = level <= 80 ? Math.max(12, level + 10) : level - 10;
        testInProgress.current = { id: monitor.id, level };
        setOriginal(testInProgress.current);
        window.updateBrightness(monitor.id, target);
        setMessage("请观察这块屏幕是否变亮或变暗。确认后可恢复原亮度。");
    };

    const save = (event) => {
        event.preventDefault();
        const title = name.trim();
        if (!title || !supported.length || original) return;
        const levels = Object.fromEntries(supported.map(monitor => [monitor.id, monitor.brightness]));
        const profile = {
            id: crypto.randomUUID(), uuid: crypto.randomUUID(),
            name: title, overlayType: "normal", setBrightness: true,
            monitors: levels, showInMenu: true
        };
        window.sendSettings({ profiles: [...(settings?.profiles || []), profile] });
        setName("");
        setMessage(`已保存「${title}」。可以从托盘的亮度配置菜单重新应用。`);
    };

    return (
        <section className="pageSection kx-screen-setup">
            <div className="sectionTitle">换屏向导</div>
            <p>逐屏确认亮度控制，保存当前布局的亮度配置。</p>
            <button className="button" type="button" onClick={() => window.requestMonitors(true)} disabled={!!original}>重新识别</button>
            {displays.length === 0 && <p>请连接显示器，然后重新识别。</p>}
            <ul>
                {displays.map(monitor => {
                    const canTest = supported.includes(monitor);
                    const hidden = settings?.hideDisplays?.[monitor.key];
                    return <li key={monitor.id}>
                        <div><strong>{monitor.name || "显示器"}</strong>
                            <small>{canTest ? `支持 ${monitor.type === "ddcci" ? "DDC/CI" : monitor.type.toUpperCase()} · 当前 ${Math.round(monitor.brightness)}%`
                                : hidden ? "此屏已在显示设置中隐藏"
                                : "未检测到亮度控制。请检查屏幕菜单的 DDC/CI 选项和连接方式。"}</small>
                        </div>
                        {canTest && <button className="button" type="button" disabled={!!original} onClick={() => test(monitor)}>试调</button>}
                    </li>;
                })}
            </ul>
            {original && <button className="button" type="button" onClick={restore}>恢复试调前亮度</button>}
            <form onSubmit={save}>
                <label>配置名称 <input value={name} maxLength={60} onChange={event => setName(event.target.value)} placeholder="例如 办公桌" /></label>
                <button className="button button-primary" disabled={!!original || !supported.length || !name.trim()}>保存当前亮度</button>
            </form>
            {message && <p role="status">{message}</p>}
        </section>
    );
}
