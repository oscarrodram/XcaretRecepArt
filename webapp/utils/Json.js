sap.ui.define([
    "com/xcaret/recepcionarticulos/utils/Services",
    "com/xcaret/recepcionarticulos/utils/Users"
], function (Services, Users) {
    "use strict";

    return {
        createScheduleLine: async function(oController) {
            let oView = oController.getView();
            let oModel = oView.getModel("serviceModel");
            let oModelScheduleLine = oModel.getProperty("/ScheduleLine");

            await Services.getRange(oController);
            let oRange = oModel.getProperty("/Range");

            let oScheduleLines = [];
            let oScheduleLine = {};

            // ID (puedes cambiarlo al campo que corresponda)
            oScheduleLine.EBELN = oRange.COUNT;

            // Name/Description (ajusta según tu entidad)
            oScheduleLine.NAME = oModelScheduleLine.NAME;

            // User Info
            let oUser = Users.getUserInfo();
            oScheduleLine.ERNAM = oUser.sUserId;

            // Date Info
            let oDateTime = new Date();
            let oDate = oDateTime.toISOString().split("T")[0];
            oScheduleLine.ERDAT = oDate;

            // Modifier User
            oScheduleLine.MODIF = oUser.sUserId;
            oScheduleLine.MODAT = oDate;

            // Status (ajusta según tu lógica)
            oScheduleLine.STATUS = "1";

            // Items
            let oMaterials = oModel.getProperty("/ScheduleLine/Items") || [];
            oScheduleLine.Items = [];
            for(let oMaterial of oMaterials){
                let oItem = {};
                // ID
                oItem.EBELN = oScheduleLine.EBELN;
                oItem.POSNR = oMaterial.POSNR;

                // Material
                oItem.MATNR = oMaterial.MATNR;
                oItem.MENGE = oMaterial.MENGE;

                // User Info
                oItem.ERNAM = oScheduleLine.ERNAM;
                oItem.ERDAT = oScheduleLine.ERDAT;
                oItem.MODIF = oScheduleLine.MODIF;
                oItem.MODAT = oScheduleLine.MODAT;

                // Status Position
                oItem.STATUSP = oMaterial.STATUSP;

                oScheduleLine.Items.push(oItem);
            }
            oScheduleLines.push(oScheduleLine);
            return oScheduleLines;
        },

        updateScheduleLine: function(oController) {
            let oView = oController.getView();
            let oModel = oView.getModel("serviceModel");
            let oModelScheduleLine = oModel.getProperty("/ScheduleLine");

            let oScheduleLine = {};

            // Name/Description
            oScheduleLine.NAME = oModelScheduleLine.NAME;

            // User Info
            let oUser = Users.getUserInfo();

            // Date Info
            let oDateTime = new Date();
            let oDate = oDateTime.toISOString().split("T")[0];

            // Modifier User
            oScheduleLine.MODIF = oUser.sUserId;
            oScheduleLine.MODAT = oDate;

            // Status
            oScheduleLine.STATUS = oModelScheduleLine.STATUS;

            // Items
            let oMaterials = oModel.getProperty("/ScheduleLine/Items") || [];
            oScheduleLine.Items = [];
            for(let oMaterial of oMaterials){
                let oItem = {};
                oItem.POSNR = oMaterial.POSNR;
                oItem.MATNR = oMaterial.MATNR;
                oItem.MENGE = oMaterial.MENGE;
                oItem.MODIF = oScheduleLine.MODIF;
                oItem.MODAT = oScheduleLine.MODAT;
                oItem.STATUSP = oMaterial.STATUSP;
                oScheduleLine.Items.push(oItem);
            }
            return oScheduleLine;
        },

        GetRange: function(oController) {
            let oModel = oController.getView().getModel("serviceModel");
            let oModelRanges = oModel.getProperty("/Range");
            let Count = parseInt(oModelRanges.COUNT) + 1;
            let aRange = { COUNT: Count };
            return aRange;
        },

        CreateSession: function(oController) {
            let oModel = oController.getView().getModel("serviceModel");
            let oDocument = oModel.getProperty("/ScheduleLine");
            let oUser = Users.getUserInfo();
            let oSessions = [];
            let oSession = { 
                TABLE_NAME: "MSEG",
                INT_ID: oDocument.EBELN,
                LAST_TIME: Date.now(),
                ERNAM: oUser.sUserId,
                ACTIVE: "X"
            }
            oSessions.push(oSession);
            return oSessions;
        },

        UpdateSession: function(oController) {
            let oModel = oController.getView().getModel("serviceModel");
            let oDocument = oModel.getProperty("/ScheduleLine");
            let oUser = Users.getUserInfo();
            let oSessions = [];
            let oSession = { 
                TABLE_NAME: "MSEG",
                INT_ID: oDocument.EBELN,
                LAST_TIME: Date.now().toString(),
                ERNAM: oUser.sUserId,
                ACTIVE: "X"
            }
            oSessions.push(oSession);
            return oSessions;
        }
    };
});