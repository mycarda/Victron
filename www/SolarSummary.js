function UpdateSolarSummary( data ) {
  var totalEnergy = 0.0;  // in joules
  var totalDischarge = 0.0;
  var totalCharge = 0.0;

  for (var i = 1; i < data.length; i++ ) {
    var endDate = new Date(data[i].x);
    var startDate = new Date(data[i-1].x);
    var interval = (endDate - startDate) / 1000.0;
    totalEnergy += interval * parseFloat(data[i].solarPower);
    // console.log(`interval ${interval}, solarPower ${parseFloat(data[i].solarPower)}, totalEnergy ${totalEnergy}`);
    var batteryPower = parseFloat(data[i].batteryVoltage) * parseFloat(data[i].batteryCurrent)/1000.0 * interval;
    if ( batteryPower > 0 ) {
      totalCharge += batteryPower;
    }
    else {
      totalDischarge += batteryPower;
    }
    // console.log(`batteryPower ${batteryPower},  totalCharge ${totalCharge},  totalDischarge ${totalDischarge}`);
  }
  $("#solarTotalEnergy").text( `${ ScaleJoules( totalEnergy )}J` );
  $("#batteryTotalCharge").text( `${ ScaleJoules( totalCharge )}J` );
  $("#batteryTotalDischarge").text( `${ ScaleJoules( totalDischarge )}J` );

}

function ScaleJoules( value ) {
  // returns a scaled value with prefix "k" for kilo or M for mega or no change
  if ( Math.abs(value) < 1000 ) {
    return [ `${(value).toFixed(0)}` ];
  }
  if ( Math.abs(value) < 100000 ) {
    return [ `${(value/1000.0).toFixed(1)}k` ];
  }
  if ( Math.abs(value) < 1000000 ) {
    return [ `${(value/1000.0).toFixed(0)}k` ];
  }
  return [ `${( value / 1000000.0).toFixed(1)}M` ];
}

  // console.log(`
  //          123 ${ScaleJoules(     123)}, 
  //        3,456 ${ScaleJoules(    3456)},
  //       45,678 ${ScaleJoules(   45678)},
  //      567,891 ${ScaleJoules(  567891)},
  //    5,678,912 ${ScaleJoules( 5678912)},
  //   56,789,123 ${ScaleJoules(56789123)}
  // `);
