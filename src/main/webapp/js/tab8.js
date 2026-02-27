var Tab8 = (function () {

    function create() {

        var cronField, currentCronText, logBox;

        function loadData() {
            Ext.Ajax.request({
                url: 'cron/current',
                method: 'GET',

                success: function (res) {

                    var data = Ext.decode(res.responseText);

                    // LEFT: current cron
                    if (currentCronText) {
                        currentCronText.setHtml("Current Cron: " + data.cron);
                    }

                    // RIGHT: logs ( MAIN FIX)
                    if (logBox && data.logs) {

                        logBox.setHtml(data.logs.join('\n'));

                        //  auto scroll like terminal
                        var el = logBox.getEl().dom;
                        el.scrollTop = el.scrollHeight;
                    }
                }
            });
        }

        return {
            title: 'Tab 8: Cron Scheduler',
            layout: 'hbox',
            padding: 10,

            items: [

                {
                    xtype: 'component',
                    margin: '0 0 15 0',
                    html: `
                            <div style="
                                background:#f5f5f5;
                                padding:10px;
                                border-radius:6px;
                                font-family: monospace;
                                font-size: 13px;
                                line-height: 1.5;
                            ">
                                <div>CRON FORMAT (SPRING) </div>
                                <div>SECOND  MINUTE  HOUR  DAY  MONTH  DAY-OF-WEEK</div>
                                <br/>
                                <div>Example:</div>
                                <div style="color:#2e7d32;">*/10 * * * * *</div>
                            </div>
    `
                },

                // LEFT SIDE
                {
                    xtype: 'panel',
                    width: '40%',
                    padding: 10,
                    layout: 'vbox',

                    items: [

                        {
                            xtype: 'component',
                            html: 'Current Cron:',
                            margin: '0 0 5 0'
                        },

                        {
                            xtype: 'component',
                            itemId: 'currentCron',
                            html: 'Loading...',
                            listeners: {
                                afterrender: function (cmp) {
                                    currentCronText = cmp;
                                }
                            }
                        },

                        {
                            xtype: 'textfield',
                            fieldLabel: 'New Cron',
                            margin: '20 0 10 0',
                            listeners: {
                                afterrender: function (cmp) {
                                    cronField = cmp;
                                }
                            }
                        },

                        {
                            xtype: 'button',
                            text: 'Set Cron',
                            handler: function () {

                                Ext.Ajax.request({
                                    url: 'cron/set',
                                    method: 'POST',
                                    jsonData: {
                                        cron: cronField.getValue()
                                    },
                                    headers: {
                                        'Content-Type': 'application/json'
                                    },
                                    success: function () {
                                        Ext.Msg.alert("Success", "Cron Updated");
                                        loadData();
                                    }
                                });

                            }
                        }
                    ]
                },

                // RIGHT SIDE
                {
                    xtype: 'panel',
                    flex: 1,
                    padding: 10,
                    style: 'background:#111; color:#0f0;', // console look

                    items: [
                        {
                            xtype: 'component',
                            itemId: 'logBox',
                            html: '',
                            style: `
                                font-family: monospace;
                                font-size: 13px;
                                white-space: pre-line;
                                height: 400px;
                                overflow-y: auto;
                            `,
                            listeners: {
                                afterrender: function (cmp) {
                                    logBox = cmp;
                                }
                            }
                        }
                    ]
                }

            ],

            listeners: {
                afterrender: function () {
                    loadData();

                    // LIVE REFRESH EVERY 5 SEC
                    setInterval(loadData, 5000);
                }
            }
        };
    }

    return {
        create: create
    };

})();