import React from "react";
import LineChart from "./components/Chart/LineChart/LineChart";
import { Controls } from "./components/Chart/Controls/Controls";
import { useChartData } from "./hooks/useChartData";
import { ThemeProvider } from "./theme/ThemeContext";
import ThemeSwitch from "./components/ThemeSwitch/ThemeSwitch";

import styles from "./App.module.css";

const App = () => {
    const {
        mode,
        setMode,
        selected,
        toggleVariation,
        data,
        colors,
        variations,
    } = useChartData();

    return (
        <ThemeProvider>
            <div className={styles.appContainer}>
                <div className={styles.headerRow}>
                    <h1>Interactive Line Chart</h1>
                    <ThemeSwitch />
                </div>

                <Controls
                    variations={variations}
                    selected={selected}
                    mode={mode}
                    onToggleVariation={toggleVariation}
                    onModeChange={setMode}
                    colors={colors}
                />

                <LineChart data={data} selected={selected} colors={colors} />
            </div>
        </ThemeProvider>
    );
};

export default App;
