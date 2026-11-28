const batteryVoltageColourOff        = '#777';
const batteryVoltageColourBulk       = '#5AF';
const batteryVoltageColourAbsorption = '#3BF';
const batteryVoltageColourFloat      = '#00F';
const batteryVoltageColourEqualise   = '#F77';
const batteryCurrentColour = '#FF1111'

var batteryChart;
var batteryData = { 
  datasets : [
    { 
      label : 'voltage (V)',
      pointRadius:0,
      // borderColor: batteryVoltageColour,
      segment: {
        borderColor: ((ctx) => {
          // console.log(ctx.p0.raw.batteryStatus);
          if ( ctx.p0.raw.batteryStatus == 0 ) {
              return batteryVoltageColourOff;
          }
          if ( ctx.p0.raw.batteryStatus == 3 ) {
              return batteryVoltageColourBulk;
          }
          if ( ctx.p0.raw.batteryStatus == 4 ) {
              return batteryVoltageColourAbsorption;
          }
          if ( ctx.p0.raw.batteryStatus == 5 ) {
              return batteryVoltageColourFloat;
          }
          if ( ctx.p0.raw.batteryStatus == 7 ) {
              return batteryVoltageColourEqualise;
          }
        })
      },
      backgroundColor: batteryVoltageColourFloat,
      borderWidth: 1,
      yAxisID: 'y',
      parsing: {
        yAxisKey: 'batteryVoltage'
      },
      data:[]
    },
    {
      label : 'current (mA)',
      pointRadius:0,
      borderColor: batteryCurrentColour,
      backgroundColor: batteryCurrentColour,
      borderWidth: 1,
      yAxisID: 'y1',
      parsing: {
        yAxisKey: 'batteryCurrent'
      },
      data:[]
    }
  ] 
};

function InitialiseBatteryChart() {
  var batteryCanvas = document.getElementById('batteryChart');
  batteryChart =  new Chart( batteryCanvas, {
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
          text: 'Battery',
          align: 'middle',
          font: { size: 24 }
        },
        // annotation: {
        //   annotations: {
        //     label1: {
        //       type: 'label',
        //       xValue: 30,
        //       yValue: 30,
        //       backgroundColor: '#777',
        //       content: ['This is my text', 'This is my text, second line'],
        //       font: {
        //         size: 18
        //       }
        //     }
        //   }
        // }
      },
      scales: {
        x: { type: 'time', time: { unit: 'hour', displayFormats: {hour: 'HH'} } },
        y: { max : 15.0, min : 11.0, ticks: { color: '#00F', beginAtZero:'#00F' }  },
        y1: { max : 4000, min : -4000, ticks: { color: '#F00', beginAtZero:'#F00' } }
      }
    }
  });
}

function RenderBatteryChart( data ) {

  var axisVoltageBounds = VoltageAxisRange( MaxMin.batteryVoltage.min, MaxMin.batteryVoltage.max );
  // console.log(`battery voltage axes ${axisVoltageBounds[0]}, ${axisVoltageBounds[1]}`);
  var axisCurrentBounds = CurrentAxisRange( MaxMin.batteryCurrent.min, MaxMin.batteryCurrent.max );
  // console.log(`battery current axes ${axisCurrentBounds[0]}, ${axisCurrentBounds[1]}`);

  batteryData.datasets[0].data = data;
  batteryData.datasets[1].data = data;
  batteryChart.data = batteryData;
  batteryChart.options.scales.y.max = axisVoltageBounds[1];
  batteryChart.options.scales.y.min = axisVoltageBounds[0];
  batteryChart.options.scales.y1.max = axisCurrentBounds[1];
  batteryChart.options.scales.y1.min = axisCurrentBounds[0];
  batteryChart.update();
}

function CurrentAxisRange( cmin, cmax ) {
  if (cmin < -2500 || cmax > 2500 ) {
    return [ -4000,4000 ];
  }
  if (cmin < -2000 || cmax > 2000 ) {
    return [ -2500,2500 ];
  }
  if (cmin < -1000 || cmax > 1000 ) {
    return [ -2000,2000 ];
  }
  if (cmin < -500 || cmax > 500 ) {
    return [ -1000,1000 ];
  }
  return[0,100];
}

function VoltageAxisRange( vmin, vmax ) {
  if (vmax < 14.5 && vmin > 10.5) {
    return [10.5,14.5];
  }
  if (vmax < 14.5 && vmin > 12.5) {
    return [12.5,14.5];
  }
  return [11,15];
}