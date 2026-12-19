var http = require("http");
var fs = require("fs");
var path = require("path");
var mraa = require("mraa");

var hostname = "192.168.1.3";
//http://192.168.1.3/1337
var port = 1337;
//=================================================================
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

var interval;
//======================================================================

var server = http.createServer(function (req, res) {
  console.log("Request for " + req.url + " by method " + req.method);
  var fileUrl;
  if (req.method == "GET") {
    if (req.url == "/") fileUrl = "processes.html";
    else fileUrl = req.url;
    var filePath = path.resolve(fileUrl);
    var fileExt = path.extname(filePath);
    var contentType;
    if (fileExt == ".html") contentType = "text/html";
    else if (fileExt == ".css") contentType = "text/css";
    else if (fileExt == ".js") contentType = "application/javascript";
    else if (fileExt == ".png") contentType = "image/png";
    else if (fileExt == ".PNG") contentType = "image/PNG";
    else if (fileExt == ".jpg" || fileExt == ".jpeg")
      contentType = "image/jpeg";
    else {
      res.writeHead(404);
      res.end("Unsupported file type");
      return;
    }
    fs.exists(filePath, function (exists) {
      res.writeHead(200, { "Content-Type": contentType });
      fs.createReadStream(filePath).pipe(res);
      console.log("OK 200");
    });
  } else if (req.method == "POST") {
    if (req.url == "/SysON") {
      console.log("System ON");
      GarageFun();
      res.writeHead(204);
      res.end();
    }
    if (req.url == "/SysOFF") {
      console.log("System OFF");
      CloseFun();
      res.writeHead(204);
      res.end();
    }
  } else {
    res.writeHead(404, { "Content-Type": contentType });
  }
});
server.listen(port, hostname, function () {
  console.log("Server running at http://" + hostname + ":" + port);
});

function GarageFun() {
  interval = setInterval(() => {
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
}

function CloseFun() {
  clearInterval(interval);

  LED1.write(0);
  LED2.write(0);
  LED3.write(0);
}
