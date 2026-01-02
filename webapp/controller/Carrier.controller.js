sap.ui.define([
    "sap/ui/core/mvc/Controller"
],
function (Controller) {
    "use strict";

    return Controller.extend("student.com.sap.training.advancedsapui5.fullscreen.controller.Carrier", {
        onInit: function () {

        },
                // Started By NADAGADD-1 
        onCarrierPress : function(oEvent){
            var oItem = oEvent.getParameter("listItem");
            var oContext = oItem.getBindingContext();

            var sCarrid = oContext.getProperty("Carrid");

            this.getOwnerComponent()
                .getRouter()
                .navTo("flights", {
                    carrid: sCarrid
                });
        }
                // Ended By NADAGADD-1 
    });
});
