var express = require("express");
var router = express.Router();
var controller = require("../controllers/contacts");

router
  .route("/contacts")
  .get(controller.getContacts)
  .post(controller.createContact);

router
  .route("/contacts/:id")
  .get(controller.readContact)
  .put(controller.updateContact)
  .delete(controller.deleteContact);

module.exports = router;
