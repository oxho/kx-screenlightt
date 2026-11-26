import React, { PureComponent } from "react";
import TranslateReact from "../TranslateReact"
import AppLogo from "../assets/logo.png"

let T = new TranslateReact({}, {})

export default class IntroWindow extends PureComponent {

    constructor(props) {
        super(props)
    }

    componentDidMount() {
        window.addEventListener("localizationUpdated", (e) => { T.setLocalizationData(e.detail.desired, e.detail.default); this.forceUpdate() })
        window.ipc.send('request-localization')
    }

    render() {
        return (
            <div className="page">
                <img src={AppLogo} alt="K-x屏光" />
                <div className="intro-title">{T.t("INTRO_TITLE")}</div>
                <p>{T.t("INTRO_INSTRUCTIONS")}</p>
                <div className="kx-intro-steps"><p>1. 连接显示器</p><p>2. 从托盘打开屏光</p><p>3. 逐屏调整或联动亮度</p></div>
                <button className="button" onClick={window.closeIntro}>{T.t("GENERIC_CLOSE")}</button>
            </div>
        );
    }
}
