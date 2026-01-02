sap.ui.define([
    "sap/ui/core/mvc/Controller"
],
function (Controller) {
    "use strict";

    return Controller.extend("student.com.sap.training.advancedsapui5.fullscreen.controller.Flights", {
        onInit: function () {
            this.getOwnerComponent()
                .getRouter()
                .getRoute("flights")
                .attachPatternMatched(this._onRouteMatched, this);
        },

        _onRouteMatched: function (oEvent) {
            var sCarrid = oEvent.getParameter("arguments").carrid;
            // Use sCarrid to bind flights data
            this.getView().bindElement({
                path: "/UX_C_Carrier_TP('" + sCarrid + "')",
                parameters: {
                    expand: "Flights"
                }
            });
            
        },
        
        onNavBack : function(oEvent){
            this.getOwnerComponent()
                .getRouter()
                .navTo("Overview");
        }
    });
});

