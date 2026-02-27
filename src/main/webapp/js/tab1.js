// ================= TAB 1: Ext Combobox Static =================

var Tab1 = (function () {

    function createTab1() {
		
		var storeVals = Ext.create('Ext.data.Store', {
			fields: ['name'],
	        data: [
				{ name: 'Java' },
	            { name: 'Spring' },
	            { name: 'Hibernate' }
	            	]
	        });
		
			   

        return {
            title: 'Tab 1: Dropdown',
            layout: 'anchor',
            bodyPadding: 20,

            items: [

                // Title
                {
                    xtype: 'component',
                    html: '<h2>Dropdown Components</h2>',
                    margin: '0 0 20 0'
                },

                // HTML Dropdown
                {
                    xtype: 'component',
                    html:
                        '<label> HTML Dropdown: </label><br><br>' +
                        '<select style="width:200px; padding:5px;">' +
                        '<option> Java </option>' +
                        '<option> Spring </option>' +
                        '<option> Hibernate </option>' +
                        '</select>',
                    margin: '0 0 20 0'
                },

                // Ext JS Dropdown
                {
                    xtype: 'combobox',
                    fieldLabel: 'Ext JS Dropdown',
                    store: storeVals,
                    displayField: 'name',
                    valueField: 'name',
                    queryMode: 'local',
                    editable: false,
                    width: 350
                }

            ]
        };
    }

    return {
        create: createTab1
    };

})();