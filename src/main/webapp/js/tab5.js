var Tab5 = (function () {

    function create() {

        var store = Ext.create('Ext.data.Store', {
            fields: ['id', 'name', 'gender', 'prefixOf'],
            data: []
        });

        function loadData() {
            PrefixService.retrievePrefixAll(function (data) {
                store.loadData(data);
            });
        }

        return {
            title: 'Tab 5: Excel',
            layout: 'vbox',
            padding: 20,

            items: [

                // DOWNLOAD DATA
                {
                    xtype: 'button',
                    text: 'Download Excel',
                    margin: '0 0 10 0',
                    handler: function () {
                        window.location = 'excel/export';
                    }
                },

                // DOWNLOAD TEMPLATE
                {
                    xtype: 'button',
                    text: 'Download Template',
                    margin: '0 0 10 0',
                    handler: function () {
                        window.location = 'excel/export?type=template';
                    }
                },

                // UPLOAD FORM
                {
                    xtype: 'form',
                    fileUpload: true,
                    url: 'excel/upload',
                    enctype: 'multipart/form-data',
                    margin: '10 0 10 0',

                    items: [{
                        xtype: 'filefield',
                        name: 'file',
                        fieldLabel: 'Upload Excel',
                        buttonText: 'Choose File',
                        allowBlank: false
                    }],

                    buttons: [{
                        text: 'Upload',
                        handler: function (btn) {

                            var form = btn.up('form').getForm();

                            if (form.isValid()) {
                                form.submit({
                                    waitMsg: 'Uploading...',

                                    success: function (form, action) {
                                        Ext.toast(action.result.message, 'Success');

                                        loadData(); // refresh grid after upload
                                    },

                                    failure: function (form, action) {
                                        var msg = action.result ? action.result.message : 'Upload failed';
                                        Ext.Msg.alert('Error', msg);
                                    }
                                });
                            }
                        }
                    }]
                },

                // ✅ GRID (THIS WAS MISSING)
                {
                    xtype: 'grid',
                    store: store,
                    flex: 1,
                    width: '100%',
                    columns: [
                        { text: 'ID', dataIndex: 'id', width: 80 },
                        { text: 'Name', dataIndex: 'name', flex: 1 },
                        { text: 'Gender', dataIndex: 'gender', width: 100 },
                        { text: 'Prefix Of', dataIndex: 'prefixOf', flex: 1 }
                    ]
                }

            ],

            listeners: {
                afterrender: function () {
                    loadData(); // load existing records when tab opens
                }
            }
        };
    }

    return {
        create: create
    };

})();