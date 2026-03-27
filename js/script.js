document.addEventListener('DOMContentLoaded', function () {
    // Weekly Activity Chart (Bar Chart)
    const weeklyActivityCtx = document.getElementById('weeklyActivityChart').getContext('2d');
    new Chart(weeklyActivityCtx, {
        type: 'bar',
        data: {
            labels: ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
            datasets: [
                {
                    label: 'Deposit',
                    data: [480, 350, 320, 480, 150, 390, 400],
                    backgroundColor: '#16DBCC',
                    borderRadius: 10,
                    barThickness: 15,
                },
                {
                    label: 'Withdraw',
                    data: [250, 120, 270, 380, 240, 240, 330],
                    backgroundColor: '#1814F3',
                    borderRadius: 10,
                    barThickness: 15,
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    align: 'end',
                    labels: {
                        usePointStyle: true,
                        pointStyle: 'circle',
                        padding: 20,
                        color: '#718EBF'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#F3F3F5'
                    },
                    ticks: {
                        color: '#718EBF'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#718EBF'
                    }
                }
            }
        }
    });

    // Expense Statistics Chart (Polar/Pie Chart)
    const expenseStatisticsCtx = document.getElementById('expenseStatisticsChart').getContext('2d');
    new Chart(expenseStatisticsCtx, {
        type: 'polarArea',
        data: {
            labels: ['Entertainment', 'Bill Expense', 'Investment', 'Others'],
            datasets: [{
                data: [30, 15, 20, 35],
                backgroundColor: [
                    '#343C6A',
                    '#FC7900',
                    '#2D60FF',
                    '#111111'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                r: {
                    display: false
                }
            }
        }
    });

    // Balance History Chart (Line Chart)
    const balanceHistoryCtx = document.getElementById('balanceHistoryChart').getContext('2d');
    new Chart(balanceHistoryCtx, {
        type: 'line',
        data: {
            labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'],
            datasets: [{
                label: 'Balance',
                data: [200, 400, 300, 700, 450, 600, 580],
                borderColor: '#1814F3',
                backgroundColor: (context) => {
                    const ctx = context.chart.ctx;
                    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
                    gradient.addColorStop(0, 'rgba(45, 96, 255, 0.25)');
                    gradient.addColorStop(1, 'rgba(45, 96, 255, 0)');
                    return gradient;
                },
                fill: true,
                tension: 0.4,
                pointRadius: 0,
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#F3F3F5'
                    },
                    ticks: {
                        display: false
                    }
                },
                x: {
                    grid: {
                        color: '#F3F3F5',
                        borderDash: [5, 5]
                    },
                    ticks: {
                        color: '#718EBF'
                    }
                }
            }
        }
    });
});
