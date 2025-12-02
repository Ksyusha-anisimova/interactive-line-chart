import React from "react";
import styles from "./Controls.module.css";
import { Mode } from "../../../hooks/useChartData";

interface Props {
    mode: Mode;
    setMode: (m: Mode) => void;
}

const DayWeekToggle: React.FC<Props> = ({ mode, setMode }) => {
    return (
        <div className={styles.toggle}>
            <button
                className={`${styles.toggleBtn} ${
                    mode === "day" ? styles.active : ""
                }`}
                onClick={() => setMode("day")}
                aria-pressed={mode === "day"}
            >
                Day
            </button>

            <button
                className={`${styles.toggleBtn} ${
                    mode === "week" ? styles.active : ""
                }`}
                onClick={() => setMode("week")}
                aria-pressed={mode === "week"}
            >
                Week
            </button>
        </div>
    );
};

export default DayWeekToggle;
