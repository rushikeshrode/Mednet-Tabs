var Tab6 = (function () {

    function create() {

        var store = Ext.create('Ext.data.Store', {
            fields: ['id', 'name', 'gender', 'prefixOf'],
            proxy: {
                type: 'ajax',
                url: 'prefix/list',
                reader: {
                    type: 'json'
                }
            },
            autoLoad: true
        });

        function reload() {
            store.load();
        }

        return {
            title: 'Tab 6: Entry',
            layout: 'fit',   // SAME AS TAB5
            padding: 10,

            items: [
                {
                    xtype: 'panel',
                    layout: 'vbox',
                    width: '100%',

                    items: [

                        // FORM
                        {
                            xtype: 'form',
                            width: '100%',
                            layout: 'hbox',
                            margin: '0 0 10 0',

                            items: [
                                { xtype: 'textfield', name: 'name', fieldLabel: 'Name', flex: 1 },
                                { xtype: 'textfield', name: 'gender', fieldLabel: 'Gender', flex: 1, margin: '0 0 0 10' },
                                { xtype: 'textfield', name: 'prefixOf', fieldLabel: 'Prefix Of', flex: 1, margin: '0 0 0 10' }
                            ],

                            buttons: [{
                                text: 'Add',
                                margin: '0 0 0 10',
                                handler: function (btn) {

                                    var form = btn.up('form').getForm();
                                    var values = form.getValues();

                                    Ext.Ajax.request({
                                        url: 'prefix/add',
                                        method: 'POST',
                                        jsonData: values,
                                        headers: {
                                            'Content-Type': 'application/json'
                                        },
                                        success: function () {
                                            form.reset();
                                            reload();
                                        }
                                    });
                                }
                            }]
                        },

                        // GRID
                        {
                            xtype: 'grid',
                            store: store,
                            flex: 1,
                            width: '100%',

                            columns: [
                                { text: 'ID', dataIndex: 'id' },
                                { text: 'Name', dataIndex: 'name', flex: 1 },
                                { text: 'Gender', dataIndex: 'gender' },
                                { text: 'Prefix Of', dataIndex: 'prefixOf', flex: 1 }
                            ],

                            listeners: {
                                itemdblclick: function (grid, record) {

                                    Ext.Ajax.request({
                                        url: 'prefix/delete',
                                        method: 'POST',
                                        params: {
                                            id: record.get('id')
                                        },
                                        success: function () {
                                            reload();
                                        }
                                    });

                                }
                            }
                        }
                    ]
                }
            ]
        };
    }

    return {
        create: create
    };

})();