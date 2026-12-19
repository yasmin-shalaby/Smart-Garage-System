const mraa = require("mraa");
console.log("MRAA Version: " + mraa.getVersion());

//////////////////sensors/////////////////
var IR1 = new mraa.Gpio(4); // Space1
var IR2 = new mraa.Gpio(8); // space2
var IR3 = new mraa.Gpio(10); //gate

IR1.dir(mraa.DIR_IN);
IR2.dir(mraa.DIR_IN);
IR3.dir(mraa.DIR_IN);

var IR1_R = IR1.read();
var IR2_R = IR2.read();
var IR3_R = IR3.read();

////////////////actuators/////////////////
var LED1 = new mraa.Gpio(3); // Space1
var LED2 = new mraa.Gpio(6); // space2
var LED3 = new mraa.Gpio(9); //gate

LED1.dir(mraa.DIR_OUT);
LED2.dir(mraa.DIR_OUT);
LED3.dir(mraa.DIR_OUT);

LED1.write(0);
LED2.write(0);
LED3.write(0);

setInterval(() => {
  
  IR1_R = IR1.read();
  IR2_R = IR2.read();
  IR3_R = IR3.read();

 

  if (IR1_R == 1) {
    LED1.write(1);
    console.log("space 1 available");
  } else if (IR1_R == 0) {
    LED1.write(0);
    console.log("space 1 not available");
  }

  if (IR2_R == 1) {
    LED2.write(1);
    console.log("space 2 available");
  } else if (IR2_R == 0) {
    console.log("space 2 not available");
    LED2.write(0);
  }

  

  if ((IR1_R == 1 || IR2_R == 1) && IR3_R == 0) {
    LED3.write(1);
    console.log("open gate");
  } else {
    LED3.write(0);
    console.log("closed gate");
  }
}, 5000);
