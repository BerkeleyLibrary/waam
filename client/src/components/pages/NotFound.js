import React from 'react';

import { injectIntl, defineMessages } from '../../intl';

const messages = defineMessages({
    notFound: {
        id: 'app.pages.not.found.text',
        defaultMessage: 'Page not found:',
    },
});

const NotFound = ({ location, intl: { formatMessage } }) => {
    return (
        <div className="alert alert-danger">
            {formatMessage(messages.notFound)} <code>{location.pathname}</code>
        </div>
    );
};

export default injectIntl(NotFound);
