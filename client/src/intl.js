import React from 'react';
import { useIntl } from 'react-intl';

export { defineMessages, FormattedMessage } from 'react-intl';

export function injectIntl(Component) {
    return function Internationalized(props) {
        const intl = useIntl();
        return <Component {...props} intl={intl} />;
    };
}
