import React from "react";
import styles from "./Controls.module.css";

interface Props {
    selected: string[];
    variations: string[];
    toggle: (name: string) => void;
    colors: Record<string, string>;
}

const VariationsSelector: React.FC<Props> = ({
                                                 selected,
                                                 variations,
                                                 toggle,
                                                 colors,
                                             }) => {
    const isLast = (name: string) =>
        selected.includes(name) && selected.length === 1;

    return (
        <div className={styles.variations}>
            {variations.map((v) => {
                const active = selected.includes(v);
                const locked = isLast(v);

                return (
                    <button
                        key={v}
                        className={`${styles.variationBtn} ${
                            active ? styles.active : ""
                        } ${locked ? styles.locked : ""}`}
                        onClick={() => !locked && toggle(v)}
                        aria-pressed={active}
                        aria-label={
                            locked
                                ? `${v} — cannot be deselected`
                                : `Toggle ${v}`
                        }
                    >
                        <span
                            className={styles.colorDot}
                            style={{ backgroundColor: colors[v] }}
                        />
                        {v}
                    </button>
                );
            })}
        </div>
    );
};

export default VariationsSelector;
