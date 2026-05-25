import {initializeBlock} from '@airtable/blocks/interface/ui';

function LogbookMap() {
    return (
        <iframe
            src="https://justin-lenhart.github.io/logbook/"
            style={{position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', border: 'none'}}
        />
    );
}

initializeBlock({interface: () => <LogbookMap />});
