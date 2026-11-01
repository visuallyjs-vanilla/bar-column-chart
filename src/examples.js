

import BlankChartConfig from "./configs/blank-chart";
import BasicBarConfig from "./configs/basic-bar.js";
import BasicColumnConfig from "./configs/basic-column.js";
import ColumnMultipleConfig from "./configs/column-multiple";
import BarMultipleConfig from "./configs/bar-multiple";
import BarRangeConfig from "./configs/bar-range";
import ColumnRangeConfig from "./configs/column-range";
import ColumnMin0Config from "./configs/column-min-0.js";
import BarNegativeConfig from "./configs/bar-negative";
import ColumnStackedConfig from "./configs/column-stacked";
import BarStackedConfig from "./configs/bar-stacked";
import BarGroupedConfig from "./configs/bar-grouped";
import ColumnArraySeriesConfig from "./configs/column-array-series";

export const chartOptions = [
    BasicBarConfig,
    BasicColumnConfig,
    ColumnMultipleConfig,
    BarMultipleConfig,
    BarRangeConfig,
    ColumnRangeConfig,
    ColumnMin0Config,
    BarNegativeConfig,
    ColumnStackedConfig,
    BarStackedConfig,
    BarGroupedConfig,
    ColumnArraySeriesConfig,
    BlankChartConfig
];

export const charts = [
    {
        desc: "Basic bar chart",
        config: BasicBarConfig,
        kind: "BarChart", options: BasicBarConfig
    },
    {
        desc: "Basic column chart",
        config: BasicColumnConfig,
        kind: "ColumnChart", options: BasicColumnConfig
    },
    {
        desc: "Column chart, multiple series",
        config: ColumnMultipleConfig,
        kind: "ColumnChart", options: ColumnMultipleConfig
    },
    {
        desc: "Bar chart, multiple series",
        config: BarMultipleConfig,
        kind: "BarChart", options: BarMultipleConfig
    },
    {
        desc: "Bar chart, range",
        config: BarRangeConfig,
        kind: "BarChart", options: BarRangeConfig
    },
    {
        desc: "Column chart, range",
        config: ColumnRangeConfig,
        kind: "ColumnChart", options: ColumnRangeConfig
    },
    {
        desc: "Column chart, value axis minimum 0",
        comments:`This dataset contains two values which are less than 0, but the chart specifies
        min:0 for the value axis, so the values are not shown. The same dataset is shown in the "Bar chart with negative value"
        chart, where "min" is not specified, and the negative values are shown.`,
        config: ColumnMin0Config,
        kind: "ColumnChart", options: ColumnMin0Config
    },
    {
        desc: "Bar chart with negative value",
        config: BarNegativeConfig,
        kind: "BarChart", options: BarNegativeConfig
    },
    {
        desc: "Column chart, stacked",
        config: ColumnStackedConfig,
        kind: "ColumnChart", options: ColumnStackedConfig
    },
    {
        desc: "Bar chart, stacked",
        config: BarStackedConfig,
        kind: "BarChart", options: BarStackedConfig
    },

    {
        desc: "Bar chart, grouped",
        comments:"The series in this chart are grouped by continent",
        config: BarGroupedConfig,
        kind: "BarChart", options: BarGroupedConfig
    },
    {
        desc: "Column chart, array series",
        config: ColumnArraySeriesConfig,
        kind: "ColumnChart", options: ColumnArraySeriesConfig
    },
    {
        desc: "Empty chart",
        config: BlankChartConfig,
        kind: "BarChart", options: BlankChartConfig
    }
];
