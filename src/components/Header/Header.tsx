import { Component } from "solid-js";
import "./Header.css";

const Header: Component = () => {
    return (
        <header class="app-header">
            <div class="header-content">
                {/* Left side spacer or logo if needed later */}
                <div class="spacer"></div>

                <div class="wallet-buttons">
                    <button class="wallet-btn metamask">Metamask</button>
                    <button class="wallet-btn phantom">Phantom</button>
                </div>
            </div>
        </header>
    );
};

export default Header;
