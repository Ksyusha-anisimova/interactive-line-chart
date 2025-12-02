import React from "react";
import styles from "./ThemeSwitch.module.css";
import { useTheme } from "../../theme/ThemeContext";

const ThemeSwitch: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            className={styles.switch}
            onClick={toggleTheme}
            aria-label="Toggle dark/light theme"
        >
            {theme === "light" ? "Dark" : "Light"}
        </button>
    );
};

export default ThemeSwitch;
