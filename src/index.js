const { app } = require("./App.js");
const { view } = require("./View.js");
const { update } = require("./Update.js");
const { initModel } = require("./Model.js");

const rootNode = document.getElementById("app");
app(initModel, update, view, rootNode);
