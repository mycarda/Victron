const humidityColour      = '#00F';
const temperatureColour   = '#FF1111'

var weatherChart;
var weatherData = { 
  datasets : [
    { 
      label : 'temperature (C)',
      pointRadius:0,
      borderColor: temperatureColour,
      backgroundColor: temperatureColour,
      borderWidth: 1,
      yAxisID: 'y',
      parsing: {
        yAxisKey: 'temperature'
      },
      data:[]
    },
    {
      label : 'relative humidity (%)',
      pointRadius:0,
      borderColor: humidityColour,
      backgroundColor: humidityColour,
      borderWidth: 1,
      yAxisID: 'y1',
      parsing: {
        yAxisKey: 'humidity'
      },
      data:[]
    }
  ] 
};

function InitialiseWeatherChart() {
  var weatherCanvas = document.getElementById('weatherChart');
  weatherChart =  new Chart( weatherCanvas, {
    type: 'line',
    normalized: true,
    responsive: true,
    data: {},
    options: {
      animation: false,
      fill: false,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: 'Weather',
          align: 'middle',
          font: { size: 24 }
        },
      },
      scales: {
        x: { type: 'time', time: { unit: 'hour', displayFormats: {hour: 'HH'} } },
        y: { max : 40.0, min : -10.0, ticks: { color: '#F00', beginAtZero:'#F00' }  },
        y1: { max : 100, min : 0, ticks: { color: '#00F', beginAtZero:'#00F' }  }
      }
    }
  });
}

function RenderWeatherChart( data ) {

  var axisBounds = TemperatureAxisRange( MaxMin.temperature.min, MaxMin.temperature.max );
  console.log(`${axisBounds[0]}, ${axisBounds[1]}`);
  var axisHumidityBounds = HumidityAxisRange( MaxMin.humidity.min, MaxMin.humidity.max );
  console.log(`${axisHumidityBounds[0]}, ${axisHumidityBounds[1]}`);

  weatherData.datasets[0].data = data;
  weatherData.datasets[1].data = data;
  weatherChart.data = weatherData;
  weatherChart.options.scales.y.max = axisBounds[1];
  weatherChart.options.scales.y.min = axisBounds[0];
  weatherChart.options.scales.y1.max = axisHumidityBounds[1];
  weatherChart.options.scales.y1.min = axisHumidityBounds[0];
  weatherChart.update();

}

function HumidityAxisRange( hmin, hmax ) {
  if (hmin > 50) {
    return [50,100];
  }
  return[0,100];
}

function TemperatureAxisRange( tmin, tmax ) {
  if (tmax < 10 && tmin > 0) {
    return [0,10];
  }

  if (tmax < 15 && tmin > 5) {
    return [0,15];
  }

  if (tmax < 20 && tmin > 0) {
    return [0,20];
  }

  return [-10, 40];
}