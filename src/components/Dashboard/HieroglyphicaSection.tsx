import { Component, For } from "solid-js";
import ImagePlaceholder from "../Common/ImagePlaceholder";
import "./HieroglyphicaSection.css";

const HieroglyphicaSection: Component = () => {
    // 3 items as per design
    const items = [1, 2, 3];

    return (
        <div class="dashboard-section hieroglyphica-section">
            <div class="section-header">
                <span class="icon">👁️</span> {/* Eye of Horus placeholder */}
                <h2>HIEROGLYPHICA</h2>
                <span class="icon">👁️</span>
            </div>

            <div class="items-row">
                <For each={items}>
                    {(item) => (
                        <div class="hiero-item">
                            <div class="image-container">
                                <ImagePlaceholder width="100px" height="100px" />
                            </div>
                            <div class="star-rating">
                                <svg viewBox="0 0 24 24" class="star-icon">
                                    <path fill="currentColor" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                </svg>
                                <span class="star-number">{item}</span>
                            </div>
                        </div>
                    )}
                </For>

                <div class="arrow-indicator-hiero">
                    <div class="arrow-circle">{">"}</div>
                </div>
            </div>
        </div>
    );
};

export default HieroglyphicaSection;
