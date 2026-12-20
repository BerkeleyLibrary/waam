import React from 'react';

import { injectIntl, defineMessages } from '../../intl';

import LoginForm from '../../containers/login/LoginForm';

const messages = defineMessages({
    signin: {
        id: 'app.signin.title',
        defaultMessage: 'Sign In',
    },
});

const LoginPage = props => {
    const { intl } = props;
    return (
        <div className="row">
            <div className="col-lg-6 col-md-8 offset-lg-3 offset-md-2">
                <h2>{intl.formatMessage(messages.signin)}</h2>
                <LoginForm />
            </div>
        </div>
    );
};

export default injectIntl(LoginPage);
