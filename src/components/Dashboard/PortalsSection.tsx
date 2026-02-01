import { Component, For } from "solid-js";
import "./PortalsSection.css";

const PortalsSection: Component = () => {
    const hashtags = [
        "#HiddenHistory", "#Christmas2025", "#HipHop", "#Conspiracies",
        "#BlackCampus", "#RealStNick", "#ThisIsAmerica", "#TheCulture"
    ];

    return (
        <div class="dashboard-section portals-section">
            <div class="section-header-row">
                <div class="spacer"></div> {/* Balance the header title */}
                <div class="header-title">
                    <span class="icon">☥</span>
                    <h2>TOP PORTALS</h2>
                    <span class="icon">☥</span>
                </div>
                <div class="create-btn">
                    Create <span class="plus-icon">+</span>
                </div>
            </div>

            <div class="hashtags-grid">
                <For each={hashtags}>
                    {(tag) => <button class="hashtag-btn">{tag}</button>}
                </For>

                <div class="arrow-indicator-portal">
                    <div class="arrow-circle">{">"}</div>
                </div>
            </div>
        </div>
    );
};

export default PortalsSection;
