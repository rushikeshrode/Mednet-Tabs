Ext.onReady(function () {

    Ext.create('Ext.tab.Panel', {
        renderTo: Ext.getBody(),
        width: '100%',
        height: 600,

        items: [
            Tab1.create(),
            Tab2.create(),
            Tab3.create(),
            Tab4.create(),
            Tab5.create(),
            Tab6.create(),
            Tab7.create(),
            Tab8.create()
        ]
    });

});