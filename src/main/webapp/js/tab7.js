var Tab7 = (function () {

    function create() {

        return {
            title: 'Tab 7: PDF',
            padding: 20,
            items: [
                {
                    xtype: 'button',
                    text: 'Generate PDF',
                    width: 200,
                    height: 40,
                    handler: function () {
                        window.open('pdf');
                    }
                }
            ]
        };
    }

    return {
        create: create
    };

})();