import React from "react";
import styles from "./Controls.module.css";

type Props = {
    style: string;
    setStyle: (s: string) => void;
};

const LineStyleSelector: React.FC<Props> = ({ style, setStyle }) => {
    return (
        <div className={styles.lineStyleWrapper}>
            <button
                className={`${styles.lineStyleBtn} ${style === "line" ? styles.active : ""}`}
                onClick={() => setStyle("line")}
            >
                Line
            </button>

            <button
                className={`${styles.lineStyleBtn} ${style === "smooth" ? styles.active : ""}`}
                onClick={() => setStyle("smooth")}
            >
                Smooth
            </button>

            <button
                className={`${styles.lineStyleBtn} ${style === "area" ? styles.active : ""}`}
                onClick={() => setStyle("area")}
            >
                Area
            </button>
        </div>
    );
};

export default LineStyleSelector;
