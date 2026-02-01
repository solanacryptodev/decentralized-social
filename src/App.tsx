import { Component } from "solid-js";
import BackgroundLayout from "./components/Layout/BackgroundLayout";
import Header from "./components/Header/Header";
import Dashboard from "./components/Dashboard/Dashboard";
import "./App.css";

const App: Component = () => {
  return (
    <BackgroundLayout>
      <Header />
      <Dashboard />
    </BackgroundLayout>
  );
};

export default App;
