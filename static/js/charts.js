/**
 * Clinical Diagnostic Suite - Chart.js Integrations
 * Manages differential diagnosis radar charts, risk gauge meters, and model comparison metrics.
 */

let differentialRadarChart = null;
let organRiskGaugeChart = null;
let modelBenchmarkChart = null;

const HealthcareCharts = {
  /**
   * Renders or updates the Radar Chart for Top-5 Differential Diagnoses
   */
  renderDifferentialRadar: function(canvasId, diagnoses) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const labels = diagnoses.map(d => d.disease);
    const dataValues = diagnoses.map(d => d.probability);

    if (differentialRadarChart) {
      differentialRadarChart.destroy();
    }

    const isLight = document.body.classList.contains('light-theme');
    const gridColor = isLight ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)';
    const textColor = isLight ? '#334155' : '#94a3b8';

    differentialRadarChart = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Probability Match (%)',
          data: dataValues,
          backgroundColor: 'rgba(6, 182, 212, 0.25)',
          borderColor: '#06b6d4',
          borderWidth: 2,
          pointBackgroundColor: '#38bdf8',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: '#06b6d4',
          pointRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            angleLines: { color: gridColor },
            grid: { color: gridColor },
            pointLabels: {
              color: textColor,
              font: { size: 12, family: 'Inter', weight: '600' }
            },
            ticks: {
              backdropColor: 'transparent',
              color: textColor,
              stepSize: 20,
              min: 0,
              max: 100
            }
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function(context) {
                return ` Probability: ${context.raw}%`;
              }
            }
          }
        }
      }
    });
  },

  /**
   * Renders a sleek semi-doughnut risk meter
   */
  renderRiskGauge: function(canvasId, probability, conditionName) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    if (organRiskGaugeChart) {
      organRiskGaugeChart.destroy();
    }

    let color = '#10b981'; // Green
    if (probability >= 65) color = '#f43f5e'; // Red
    else if (probability >= 35) color = '#f59e0b'; // Amber

    const isLight = document.body.classList.contains('light-theme');
    const emptyBg = isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.08)';

    organRiskGaugeChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        datasets: [{
          data: [probability, 100 - probability],
          backgroundColor: [color, emptyBg],
          borderWidth: 0,
          circumference: 180,
          rotation: 270
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '75%',
        plugins: {
          legend: { display: false },
          tooltip: { enabled: false }
        }
      }
    });
  },

  /**
   * Renders Model Accuracy & F1-Score comparison bar chart in Benchmark Hub
   */
  renderModelBenchmark: function(canvasId, metricsData) {
    const ctx = document.getElementById(canvasId);
    if (!ctx || !metricsData) return;

    if (modelBenchmarkChart) {
      modelBenchmarkChart.destroy();
    }

    const labels = [
      'Symptom Predictor',
      'Heart Disease',
      'Diabetes',
      'Kidney (CKD)',
      'Liver Disease',
      "Parkinson's"
    ];

    const keys = ['symptoms', 'heart', 'diabetes', 'kidney', 'liver', 'parkinsons'];
    const testAccs = keys.map(k => metricsData[k] ? metricsData[k].test_accuracy : 0);
    const cvAccs = keys.map(k => metricsData[k] ? metricsData[k].cv_accuracy_mean : 0);

    const isLight = document.body.classList.contains('light-theme');
    const gridColor = isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.06)';
    const textColor = isLight ? '#475569' : '#94a3b8';

    modelBenchmarkChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Test Accuracy (%)',
            data: testAccs,
            backgroundColor: 'rgba(6, 182, 212, 0.8)',
            borderRadius: 6
          },
          {
            label: '5-Fold CV Accuracy (%)',
            data: cvAccs,
            backgroundColor: 'rgba(99, 102, 241, 0.8)',
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            min: 50,
            max: 100,
            grid: { color: gridColor },
            ticks: { color: textColor }
          },
          x: {
            grid: { display: false },
            ticks: { color: textColor }
          }
        },
        plugins: {
          legend: {
            labels: { color: textColor, font: { family: 'Inter', weight: '500' } }
          }
        }
      }
    });
  }
};
