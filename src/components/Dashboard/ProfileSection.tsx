import { Component } from "solid-js";
import "./ProfileSection.css";

const ProfileSection: Component = () => {
    return (
        <div class="dashboard-section profile-section">
            <div class="section-header">
                <span class="icon">⚠️</span> {/* Pyramid placeholder */}
                <h2>BRIAN</h2>
                <span class="icon">⚠️</span>
            </div>

            <div class="profile-content">
                <div class="action-column left">
                    <button class="action-btn">View Profile</button>
                    <button class="action-btn">Your Portals</button>
                </div>

                <div class="stats-column">
                    <div class="main-stat">52 SPS</div>
                    <div class="sub-stat">12,103 WAS Owned</div>
                    <div class="sub-stat">100 PILLAR Owned</div>
                </div>

                <div class="action-column right">
                    <button class="action-btn">Chat With Thoth</button>
                    <button class="action-btn">Settings</button>
                </div>

                <div class="arrow-indicator">
                    <div class="arrow-circle">{">"}</div>
                </div>
            </div>
        </div>
    );
};

export default ProfileSection;
