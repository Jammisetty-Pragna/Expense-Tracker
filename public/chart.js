new Chart(document.getElementById('pieChart'), {
  type: 'pie',
  data: data,
  options: {
    responsive: true, // Allows the chart to resize based on the screen size
    maintainAspectRatio: false, // Ensures the chart doesn't stretch disproportionately
  },
});
