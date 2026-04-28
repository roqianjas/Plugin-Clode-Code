interface ChartData {
    name: string;
    labels: string[];
    values: number[];
}
interface AddChartArgs {
    presentationId: string;
    chartType: 'bar' | 'line' | 'pie' | 'column' | 'area';
    title?: string;
    data: ChartData[];
    template?: string;
}
export declare class ChartManager {
    addChart(args: AddChartArgs): {
        success: boolean;
        message: string;
    };
    private formatChartData;
    private calculateMaxValue;
    private getChartColors;
}
export declare const chartManager: ChartManager;
export {};
//# sourceMappingURL=add-chart.d.ts.map