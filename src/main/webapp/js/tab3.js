var Tab3 = (function() {

	function create() {

		var store = Ext.create('Ext.data.Store', {
			fields: ['name', 'code', 'type', 'phone', 'dept', 'status', 'date'],

			pageSize: 5,

			proxy: {
				type: 'memory',
				enablePaging: true,   
				data: [
					{ name: 'ABEENA JOSEPH', code: 'M11352', type: 'Staff', phone: '0000000000', dept: 'NURSING', status: 'Confirmed', date: '01-01-2022' },
					{ name: 'ABHIJITH P B', code: 'M11326', type: 'Doctor', phone: '0000000000', dept: 'RADIOLOGY', status: 'Confirmed', date: '19-01-2022' },
					{ name: 'ABHISHEK JAIN', code: 'S50001', type: 'Doctor', phone: '0000000000', dept: 'ULTRASOUND', status: 'Confirmed', date: '01-01-2022' },
					{ name: 'ABIN DEV T', code: 'M11535', type: 'Staff', phone: '0000000000', dept: 'INSURANCE', status: 'Confirmed', date: '05-08-2022' },
					{ name: 'ABIN JOSE', code: '007', type: 'Staff', phone: '0000000000', dept: 'PHYSIOTHERAPY', status: 'Confirmed', date: '15-07-2021' },
					{ name: 'ABIN SURI', code: 'M12', type: 'Staff', phone: '0000000000', dept: 'RADIOLOGY', status: 'Confirmed', date: '-' }
				],
				reader: {
					type: 'json'
				}
			},

			autoLoad: true
		});

		//  enable paging
		store.loadPage(1);

		return {
			title: 'Tab 3: List',
			layout: 'vbox',
			bodyPadding: 10,

			items: [

				//  SEARCH BAR
				{
					xtype: 'container',
					layout: 'hbox',
					margin: '0 0 10 0',

					items: [

						{
							xtype: 'textfield',
							emptyText: 'Search Name',
							width: 150,
							listeners: {
								change: applyFilters
							}
						},

						{
							xtype: 'textfield',
							emptyText: 'Search Code',
							width: 150,
							margin: '0 0 0 10',
							listeners: {
								change: applyFilters
							}
						},

						{
							xtype: 'combobox',
							emptyText: 'User Type',
							width: 120,
							margin: '0 0 0 10',
							store: ['Staff', 'Doctor'],
							listeners: {
								change: applyFilters
							}
						},

						{
							xtype: 'combobox',
							emptyText: 'Department',
							width: 150,
							margin: '0 0 0 10',
							store: ['NURSING', 'RADIOLOGY', 'INSURANCE'],
							listeners: {
								change: applyFilters
							}
						}

					]
				},

				// GRID
				{
					xtype: 'grid',
					store: store,
					flex: 1,
					width: '100%',

					columns: [
						{ text: 'Name', dataIndex: 'name', flex: 1 },
						{ text: 'Code', dataIndex: 'code' },
						{ text: 'User Type', dataIndex: 'type' },
						{ text: 'Phone', dataIndex: 'phone' },
						{ text: 'Department', dataIndex: 'dept', flex: 1 },
						{ text: 'Status', dataIndex: 'status' },
						{ text: 'Joining Date', dataIndex: 'date' }
					],

					bbar: {
						xtype: 'pagingtoolbar',
						displayInfo: true,
						store: store
					}
				}

			]
		};

		// COMBINED FILTER FUNCTION 
		function applyFilters() {

			var container = this.up('container');

			var name = container.items.getAt(0).getValue() || '';
			var code = container.items.getAt(1).getValue() || '';
			var type = container.items.getAt(2).getValue() || '';
			var dept = container.items.getAt(3).getValue() || '';

			store.clearFilter();

			store.filterBy(function(record) {

				return record.get('name').toLowerCase().includes(name.toLowerCase()) &&
					record.get('code').toLowerCase().includes(code.toLowerCase()) &&
					record.get('type').toLowerCase().includes(type.toLowerCase()) &&
					record.get('dept').toLowerCase().includes(dept.toLowerCase());

			});
			store.loadPage(1);
		}
	}

	return {
		create: create
	};

})();