import { Component } from "solid-js";
import ProfileSection from "./ProfileSection";
import PortalsSection from "./PortalsSection";
import HieroglyphicaSection from "./HieroglyphicaSection";
import "./Dashboard.css";

const Dashboard: Component = () => {
    return (
        <div class="dashboard-container">
            <ProfileSection />
            <PortalsSection />
            <HieroglyphicaSection />
        </div>
    );
};

export default Dashboard;
