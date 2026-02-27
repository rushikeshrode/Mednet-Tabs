// ================= TAB 2: POPUP Static =================

var Tab2 = (function () {

    function create() {

        return {
            title: 'Tab 2: Popup',
            layout: 'anchor',
            bodyPadding: 20,

            items: [

                {
                    xtype: 'button',
                    text: 'Patient Details',
                    width: 150,

                    handler: function () {

                        Ext.create('Ext.window.Window', {
                            title: 'Patient Details',
                            width: 700,
                            height: 500,
                            modal: true,
                            layout: 'vbox',
                            bodyPadding: 10,

                            items: [

                                // TOP DETAILS SECTION
                                {
                                    xtype: 'container',
                                    layout: 'hbox',
                                    width: '100%',
                                    margin: '0 0 20 0',

                                    items: [

                                        // LEFT LABELS
                                        {
                                            xtype: 'container',
                                            width: 200,
                                            layout: 'vbox',

                                            items: [
                                                { xtype: 'component', html: '<b>Name :</b>' },
                                                { xtype: 'component', html: '<b>MRN :</b>' },
                                                { xtype: 'component', html: '<b>Date Of Birth :</b>' },
                                                { xtype: 'component', html: '<b>Age :</b>' },
                                                { xtype: 'component', html: '<b>Gender :</b>' },
                                                { xtype: 'component', html: '<b>Address :</b>' },
                                                { xtype: 'component', html: '<b>Reg Date :</b>' },
                                                { xtype: 'component', html: '<b>Status :</b>' }
                                            ]
                                        },

                                        // RIGHT VALUES
                                        {
                                            xtype: 'container',
                                            layout: 'vbox',

                                            items: [
                                                { xtype: 'component', html: 'CT SCAN' },
                                                { xtype: 'component', html: 'CYTOLOGY' },
                                                { xtype: 'component', html: 'DIGITAL X-RAY' },
                                                { xtype: 'component', html: 'FLUID EXAMINATION' },
                                                { xtype: 'component', html: 'GASTROENTEROLOGY INVESTIGATION' },
                                                { xtype: 'component', html: 'HAEMATOLOGY' },
                                                { xtype: 'component', html: 'HARMONES' },
                                                { xtype: 'component', html: 'HISTOPATHOLOGY' }
                                            ]
                                        }

                                    ]
                                },

                                //  HTML EDITOR LABEL
                                {
                                    xtype: 'component',
                                    html: '<b>Text Editor</b>',
                                    margin: '10 0 5 0'
                                },

                                //  HTML EDITOR
                                {
                                    xtype: 'htmleditor',
                                    width: '100%',
                                    height: 200,
                                    value: 'Start typing here...'
                                }

                            ],

                            buttons: [
                                {
                                    text: 'Close',
                                    handler: function (btn) {
                                        btn.up('window').close();
                                    }
                                }
                            ]

                        }).show();
                    }
                }

            ]
        };
    }

    return {
        create: create
    };

})();