sap.ui.define([
    "com/xcaret/recepcionarticulos/utils/Users"
], function (Users) {
    "use strict";

    // Cambia aquí si usas otra tabla de sesión (ej: "MSEG" para tu nuevo proyecto)
    const SESSION_TABLE_NAME = "MSEG";

    return {
        getHost: function() {
            let host = "";
            var sHost = window.location.hostname;
            if (sHost.includes("btpdev")) {
                host = "https://experiencias-xcaret-parques-s-a-p-i-de-c-v--xc-btpdev-15aca4ac6.cfapps.us10-001.hana.ondemand.com";
            } else if (sHost.includes("qas-btp")) {
                host = "https://node.cfapps.us10-001.hana.ondemand.com";
            } else if (sHost.includes("prd-btp")) {
                host = "https://node-api-prd.cfapps.us10-001.hana.ondemand.com";
            } else if (sHost.includes("-workspaces-")) {
                host = "https://experiencias-xcaret-parques-s-a-p-i-de-c-v--xc-btpdev-15aca4ac6.cfapps.us10-001.hana.ondemand.com";
            }
            return host;
        },

        /// ---------- Sessions ---------- ///
        GetSession: async function(controller, sDocumentId){
            let view = controller.getView();
            let host = this.getHost();
            try {
                let response = await fetch(host + `/Session?$filter=TABLE_NAME EQ '${SESSION_TABLE_NAME}' AND INT_ID EQ '${sDocumentId}'`, { method: "GET" });
                if (!response.ok) throw new Error(`${response.error}`);
                let responseData = await response.json();
                if(responseData.error) return false;
                if(!responseData.result.length) return false;
                let oSession = responseData.result[0];
                let oModel = view.getModel("serviceModel");
                oModel.setProperty(`/Session`, oSession);
                return true;
            } catch (error) {
                return console.error(error);
            }
        },

        PostSession: async function (oController, oBody) {
            let host = this.getHost();
            try {
                let response = await fetch(host + `/Session`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(oBody)
                });
                if (!response.ok) throw new Error(`${await response.text()}`);
                let responseData = await response.json();
                return responseData.result;
            } catch (error) {
                return `Error: ${error.message}`;
            }
        },

        UpdateSession: async function (oController, oBody) {
            let host = this.getHost();
            try {
                let response = await fetch(host + `/Session`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(oBody)
                });
                if (!response.ok) throw new Error(`${await response.text()}`);
                let responseData = await response.json();
                return responseData.result;
            } catch (error) {
                return `Error: ${error.message}`;
            }
        },

        DeleteSession: async function (DocumentID) {
            let host = this.getHost();
            let oUser = Users.getUserInfo();
            let sTable = SESSION_TABLE_NAME;
            try {
                let response = await fetch(host + `/Session/${sTable}/${DocumentID}/${oUser.sUserId}`, {
                    method: "DELETE"
                });
                if (!response.ok) throw new Error(`${await response.text()}`);
                return "Erased"
            } catch (error) {
                return `Error: ${error.message}`;
            }
        },

        DeleteUserSessions: async function () {
            let host = this.getHost();
            let oUser = Users.getUserInfo();
            let sTable = SESSION_TABLE_NAME;
            try {
                let response = await fetch(host + `/AllUserSession/${sTable}/${oUser.sUserId}`, {
                    method: "DELETE"
                });
                if (!response.ok) throw new Error(`${await response.text()}`);
                return "Erased"
            } catch (error) {
                return `Error: ${error.message}`;
            }
        },

        DeleteAllSessions: async function () {
            let host = this.getHost();
            let datetime = Date.now() - 300000;
            let sTable = SESSION_TABLE_NAME;
            try {
                let response = await fetch(host + `/AllSession/${sTable}/${datetime}`, {
                    method: "DELETE"
                });
                if (!response.ok) throw new Error(`${await response.text()}`);
                return "Erased"
            } catch (error) {
                return `Error: ${error.message}`;
            }
        }
    };
});