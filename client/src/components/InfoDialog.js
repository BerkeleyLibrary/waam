import React from 'react';

import { Link } from 'react-router-dom';

import { injectIntl, defineMessages } from '../intl';

const labels = defineMessages({
    title: {
        id: 'app.help.link.label',
        defaultMessage: 'Help',
    },
});

const HelpButton = ({ intl: { formatMessage } }) => {
    return (
        <Link to="/help" className="btn btn-outline-info btn-sm">
            <i className="fas fa-info-circle" /> {formatMessage(labels.title)}
        </Link>
    );
};

export default injectIntl(HelpButton);
