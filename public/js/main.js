function puzzel() {
  var num = Math.floor(Math.random() * 50) + 1;
  var i = 6;
  var flag;
  var win = 0;
  var ans = [];

  while (i) {
    ans.push(parseInt(prompt("Guess a Number 1-50" + " (" + num + ")")));
    flag =
      isNaN(ans[ans.length - 1]) ||
      ans[ans.length - 1] < 1 ||
      ans[ans.length - 1] > 50;

    while (flag) {
      ans.pop();
      ans.push(parseInt(prompt("Invalid try agan!")));

      flag =
        isNaN(ans[ans.length - 1]) ||
        ans[ans.length - 1] < 1 ||
        ans[ans.length - 1] > 50;
    }

    if (ans[ans.length - 1] > num) {
      alert("the number is too high!");
    } else if (ans[ans.length - 1] < num) {
      alert("the number is too low!");
    } else {
      alert("Valid Guess!");
      win = 1;
      break;
    }

    i--;
  }

  alert("you enterd " + ans.join() + " the true number is " + num);

  // ===========================================================================

  sysControl = document.getElementById("sys-control");

  if (win) {
    setTimeout(function () {
      var div = document.createElement("div");

      div.classList.add("control", "remove");

      var image = document.createElement("img");
      image.setAttribute("src", "media/sys.jpg");
      image.setAttribute("width", "50%");
      image.setAttribute("style", "margin-right:20px");
      
      var Form = document.createElement("form");
      
      Form.setAttribute("method", "post");
      // Form.setAttribute("action", "localhost");
      Form.setAttribute("action", "http://192.168.1.3/1337");


      
      var on = document.createElement("input");
      on.setAttribute("type", "button");
      on.setAttribute("value", "ON");
      on.setAttribute("class", "on");

      var off = document.createElement("input");
      off.setAttribute("type", "button");
      off.setAttribute("value", "OFF");
      off.setAttribute("class", "off");

      var status = document.createElement("p");
      status.id = "device-status";
      status.innerText = "Loading device status...";

      Form.appendChild(on);
      Form.appendChild(off);
      Form.appendChild(status);




  //=====================================================================
      // Retrieve device status
      function getStatus() {
        fetch("/device")
          .then(function (response) {
            if (!response.ok) {
              throw new Error("Unable to retrieve device status");
            }

            return response.json();
          })
          .then(function (device) {
            status.innerText = "Device Status: " + device.state;
          })
          .catch(function (error) {
            status.innerText = "Unable to retrieve device status";
            console.error(error);
          });
      }

      // Update device status
      function updateStatus(url) {
        status.innerText = "Updating...";

        fetch(url, { method: "POST" })
          .then(function (response) {
            if (!response.ok) {
              throw new Error("Update failed");
            }

            return response.text();
          })
          .then(function (message) {
            console.log(message);
            getStatus();
          })
          .catch(function (error) {
            status.innerText = "Unable to update device status";
            console.error(error);
          });
      }

      on.addEventListener("click", function () {
        updateStatus("/SysON");
      });

      off.addEventListener("click", function () {
        updateStatus("/SysOFF");
      });

      // Get initial status
      getStatus();

      div.appendChild(image);
      div.appendChild(Form);

      sysControl.after(div);
      sysControl.remove();
    }, 1000);
  } else {
    var p = document.createElement("p");

    var text = document.createTextNode("Cannot Access the IoT Device!");
    p.appendChild(text);

    p.setAttribute("class", "remove");
    var accessDiv = document.getElementsByClassName("acssess")[0];
    accessDiv.after(p);
    sysControl.remove();
  }

  var reset = document.getElementById("reset");

  var restBtn = document.createElement("button");
  restBtn.setAttribute("class", "on");
  restBtn.setAttribute("onclick", "rest()");
  restBtn.setAttribute("style", "margin: 20px;");
  restBtn.innerText = "Reset";

  reset.appendChild(restBtn);
}

function rest() {
  var ele = document.getElementsByClassName("remove");

  while (ele.length > 0) {
    ele[0].remove();
  }

  var accessDiv = document.getElementsByClassName("acssess")[0];

  var BTN = document.createElement("button");
  BTN.setAttribute("onclick", "puzzel()");
  BTN.setAttribute("class", "on");
  BTN.setAttribute("id", "sys-control");
  BTN.setAttribute("style", "margin: 20px;");
  BTN.innerText = "Access IoT Device";

  accessDiv.appendChild(BTN);

  document.getElementById("reset").innerHTML = "";
}
