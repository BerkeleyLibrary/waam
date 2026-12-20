import React from 'react';

import { Link } from 'react-router-dom';
import { withRouter } from '../router';

import { Field } from 'react-final-form';
import withForm from '../withForm';

import zxcvbn from 'zxcvbn';

import { injectIntl, defineMessages } from '../intl';

import { update } from '../actions/authActions';

import { renderTextField } from '../components/shared/FormComponents';

import Loader from '../components/shared/Loader';

const messages = defineMessages({
    nameHint: {
        id: 'app.update.account.name.hint',
        defaultMessage: 'Enter a name.',
    },
    nameLabel: {
        id: 'app.update.account.name.label',
        defaultMessage: 'Your full name',
    },
    emailHint: {
        id: 'app.update.account.email.hint',
        defaultMessage: 'you@example.com',
    },
    emailLabel: {
        id: 'app.update.account.email.label',
        defaultMessage: 'Your e-mail',
    },
    passHint: {
        id: 'app.update.account.pass.hint',
        defaultMessage: 'your password',
    },
    passLabel: {
        id: 'app.update.account.pass.label',
        defaultMessage: 'Password',
    },
    repeatPassLabel: {
        id: 'app.update.account.re.pass.label',
        defaultMessage: 'Re-enter password',
    },
    updateAccountInfo: {
        id: 'app.update.account.buttons.update',
        defaultMessage: 'Update account info',
    },
    cancel: {
        id: 'app.update.account.buttons.cancel',
        defaultMessage: 'Cancel',
    },
});

const validate = values => {
    const errors = {};
    const requiredFields = ['name'];
    requiredFields.forEach(field => {
        if (!values[field]) {
            errors[field] = 'required';
        }
    });

    if (values.password) {
        const passwordChecker = zxcvbn(values.password, ['amms']);

        if (passwordChecker.score < 3) {
            errors.password =
                passwordChecker.feedback.warning ||
                (passwordChecker.feedback.suggestions.length &&
                    passwordChecker.feedback.suggestions[0]);
        }
    }

    if (values.password !== values.repeatPassword) {
        errors.repeatPassword = 'passwords.do.not.match';
    }

    return errors;
};

const AccountForm = props => {
    const {
        handleSubmit,
        pristine,
        submitting,
        intl: { formatMessage },
    } = props;
    return (
        <form onSubmit={handleSubmit}>
            {
                <div>
                    <div>
                        <Field
                            name="name"
                            component={renderTextField}
                            label={formatMessage(messages.nameLabel)}
                            placeholder={formatMessage(messages.nameHint)}
                        />
                    </div>
                    <div>
                        <Field
                            name="password"
                            component={renderTextField}
                            label={formatMessage(messages.passLabel)}
                            type="password"
                        />
                    </div>

                    <div>
                        <Field
                            name="repeatPassword"
                            component={renderTextField}
                            label={formatMessage(messages.repeatPassLabel)}
                            type="password"
                        />
                    </div>
                    <div>
                        <button
                            className="btn btn-outline-primary"
                            disabled={pristine || submitting}
                            type="submit"
                        >
                            {formatMessage(messages.updateAccountInfo)}
                        </button>{' '}
                        <Link
                            to="/dashboard"
                            className="btn btn-outline-secondary"
                        >
                            {formatMessage(messages.cancel)}
                        </Link>
                    </div>
                </div>
            }

            {submitting && <Loader />}
        </form>
    );
};

export default withRouter(
    injectIntl(
        withForm(AccountForm, update, validate)
    )
);
