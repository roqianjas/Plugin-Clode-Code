import { presentationManager } from './create-presentation.js';
import { templateRegistry } from '../templates/template-registry.js';
import { typography } from '../utils/typography.js';
import { LayoutEngine } from '../generators/layout-engine.js';
export class ChartManager {
    addChart(args) {
        const { presentationId, chartType, title = '', data, template = 'modern-minimal' } = args;
        const pres = presentationManager.getPresentation(presentationId);
        if (!pres) {
            return { success: false, message: `Presentation with ID ${presentationId} not found` };
        }
        const selectedTemplate = templateRegistry.get(template) || templateRegistry.getDefault();
        const slide = pres.addSlide();
        slide.background = { color: selectedTemplate.colors.background };
        if (title) {
            slide.addText(title, {
                x: '8%',
                y: '8%',
                w: '84%',
                h: '10%',
                fontSize: typography.heading1.fontSize,
                bold: typography.heading1.bold,
                fontFace: typography.heading1.fontFace,
                color: selectedTemplate.colors.primary,
                align: 'left',
                valign: 'middle'
            });
        }
        const chartPos = LayoutEngine.chartPosition();
        const chartData = this.formatChartData(data, chartType);
        const chartOptions = {
            x: chartPos.x,
            y: chartPos.y,
            w: chartPos.w,
            h: chartPos.h,
            showTitle: false,
            showLegend: data.length > 1,
            legendPos: 'r',
            showLabel: true,
            dataLabelColor: selectedTemplate.colors.text,
            valAxisMaxVal: this.calculateMaxValue(data),
            chartColors: this.getChartColors(selectedTemplate, data.length)
        };
        switch (chartType) {
            case 'bar':
                slide.addChart(pres.ChartType.bar, chartData, chartOptions);
                break;
            case 'column':
                slide.addChart(pres.ChartType.bar, chartData, { ...chartOptions, barDir: 'col' });
                break;
            case 'line':
                slide.addChart(pres.ChartType.line, chartData, chartOptions);
                break;
            case 'pie':
                slide.addChart(pres.ChartType.pie, chartData, { ...chartOptions, showLegend: true });
                break;
            case 'area':
                slide.addChart(pres.ChartType.area, chartData, chartOptions);
                break;
        }
        return { success: true, message: `Added ${chartType} chart to presentation ${presentationId}` };
    }
    formatChartData(data, chartType) {
        if (chartType === 'pie' && data.length > 0) {
            return data[0].labels.map((label, idx) => ({
                name: label,
                labels: [label],
                values: [data[0].values[idx]]
            }));
        }
        return data.map(series => ({
            name: series.name,
            labels: series.labels,
            values: series.values
        }));
    }
    calculateMaxValue(data) {
        let max = 0;
        for (const series of data) {
            const seriesMax = Math.max(...series.values);
            if (seriesMax > max)
                max = seriesMax;
        }
        return Math.ceil(max * 1.1);
    }
    getChartColors(template, count) {
        const baseColors = [
            template.colors.primary,
            template.colors.secondary,
            template.colors.accent,
            '95A5A6',
            'E74C3C',
            '9B59B6'
        ];
        return baseColors.slice(0, Math.max(count, 1));
    }
}
export const chartManager = new ChartManager();
//# sourceMappingURL=add-chart.js.map