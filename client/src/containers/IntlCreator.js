import React from 'react';
import { IntlProvider } from 'react-intl';
import translations from '../i18n';

export default ({ children, locale }) => (
    <IntlProvider locale={locale} messages={translations[locale]} textComponent="span">
        {children}
    </IntlProvider>
);
