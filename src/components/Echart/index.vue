<template>
    <div ref="chartContainer" class="chart" style="width: 100%; height: 100%;"></div>
</template>

<script>
import * as echarts from 'echarts';

export default {
    props: ['options'],
    mounted() {
        this.chart = echarts.init(this.$refs.chartContainer);
        this.chart.setOption(this.options);
    },
    beforeDestroy() {
        if (this.chart) {
            this.chart.dispose();
        }
    },
    watch: {
        options: {
            handler(newOptions) {
                if (this.chart) {
                    this.chart.setOption(newOptions);
                }
            },
            deep: true
        }
    }
};
</script>

<style scoped>
.chart {
    width: 100%;
    height: 100%;
}
</style>