var Tab4 = (function () {

    function create() {

        // STORE
        var store = Ext.create('Ext.data.Store', {
            fields: ['id', 'name', 'gender', 'prefixOf'],
            data: []
        });

        // LOAD DATA FROM DWR
        function loadData() {
            PrefixService.retrievePrefixAll(function (data) {
                console.log(data);
                store.loadData(data);
            });
        }

        // FORM
        var form = Ext.create('Ext.form.Panel', {
            layout: 'hbox',
            height: 80,
            margin: '0 0 10 0',

            items: [
                {
                    xtype: 'textfield',
                    fieldLabel: 'Prefix',
                    name: 'name',
                    width: 200
                },
                {
                    xtype: 'textfield',
                    fieldLabel: 'Gender',
                    name: 'gender',
                    width: 200,
                    margin: '0 0 0 10'
                },
                {
                    xtype: 'textfield',
                    fieldLabel: 'Prefix Of',
                    name: 'prefixOf',
                    width: 250,
                    margin: '0 0 0 10'
                },
                {
                    xtype: 'button',
                    text: 'Add',
                    margin: '0 0 0 10',
                    handler: function () {

                        var values = form.getValues();

                        PrefixService.savePrefix(values, function () {
                            loadData();
                            form.reset();
                        });
                    }
                }
            ]
        });

        // GRID
        var grid = Ext.create('Ext.grid.Panel', {
            store: store,
            flex: 1,

            columns: [
                { text: 'ID', dataIndex: 'id' },
                { text: 'Name', dataIndex: 'name', flex: 1 },
                { text: 'Gender', dataIndex: 'gender' },
                { text: 'Prefix Of', dataIndex: 'prefixOf', flex: 1 },
                {
                    xtype: 'actioncolumn',
                    text: 'Delete',
                    width: 80,
                    items: [{
                        iconCls: 'x-fa fa-trash',
                        tooltip: 'Delete',
                        handler: function (grid, rowIndex) {
                            var record =  store.getAt(rowIndex);

                            Ext.Msg.confirm('Delete', 'Delete this record?', function (btn) {
                                if (btn === 'yes') {
                                    PrefixService.deletePrefixById(record.get('id'), function () {
                                        loadData();
                                    });
                                }
                            });
                        }
                    }]
                }
            ],

            listeners: {
                itemdblclick: function (grid, record) {
                    Ext.Msg.confirm('Delete', 'Delete this record?', function (btn) {
                        if (btn === 'yes') {
                            PrefixService.deletePrefixById(record.get('id'), function () {
                                loadData();
                            });
                        }
                    });
                }
            }
        });

        // INITIAL LOAD
        setTimeout(loadData, 500);

        return {
            title: 'Tab 4: Entry',
            layout: {
                type: 'vbox',
                align: 'stretch'
            },
            padding: 10,

            items: [
                form,
                grid
            ]
        };
    }

    return {
        create: create
    };

})();