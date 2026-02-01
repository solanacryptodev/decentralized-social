import { Component, JSX } from "solid-js";
import "./BackgroundLayout.css";

interface Props {
    children: JSX.Element;
}

const BackgroundLayout: Component<Props> = (props) => {
    return (
        <div class="background-layout">
            {/* Pattern overlay or canvas can go here later */}
            <div class="background-pattern"></div>
            <div class="content-layer">
                {props.children}
            </div>
        </div>
    );
};

export default BackgroundLayout;
