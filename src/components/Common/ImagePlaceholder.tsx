import { Component } from "solid-js";
import "./ImagePlaceholder.css";

interface Props {
    label?: string;
    width?: string;
    height?: string;
}

const ImagePlaceholder: Component<Props> = (props) => {
    return (
        <div
            class="image-placeholder"
            style={{
                width: props.width || "100%",
                height: props.height || "100%"
            }}
        >
            <div class="placeholder-content">
                {props.label || "Image"}
            </div>
        </div>
    );
};

export default ImagePlaceholder;
