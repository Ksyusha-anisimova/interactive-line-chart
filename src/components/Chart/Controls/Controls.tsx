import React from "react";
import styles from "./Controls.module.css";

import VariationsSelector from "./VariationsSelector";
import DayWeekToggle from "./DayWeekToggle";

interface Props {
    variations: string[];
    selected: string[];
    mode: "day" | "week";
    onToggleVariation: (v: string) => void;
    onModeChange: (m: "day" | "week") => void;
    colors: Record<string, string>;
}

export const Controls: React.FC<Props> = ({
                                              variations,
                                              selected,
                                              mode,
                                              onToggleVariation,
                                              onModeChange,
                                              colors,
                                          }) => {
    return (
        <div className={styles.controlsWrapper}>
            <VariationsSelector
                variations={variations}
                selected={selected}
                toggle={onToggleVariation}
                colors={colors}
            />

            <DayWeekToggle mode={mode} setMode={onModeChange} />
        </div>
    );
};
