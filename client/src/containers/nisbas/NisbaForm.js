import React from 'react';
import { Link } from 'react-router-dom';
import { Field } from 'react-final-form';
import withForm from '../../withForm';
import { connect } from 'react-redux';
import { injectIntl, defineMessages } from '../../intl';

import { addNisba } from '../../actions/nisbas';
import DiacriticsWithArabicKeyBoard from '../../components/shared/DiacriticsWithArabicKeyBoard';

import {
    renderTextField,
    renderMultiLineTextField,
} from '../../components/shared/FormComponents';

import { formFields, hiddenFormFields } from './nisbaFields';

const messages = defineMessages({
    add: {
        id: 'app.nisbas.add.form.add',
        defaultMessage: 'save',
    },
    cancel: {
        id: 'app.nisbas.add.form.cancel',
        defaultMessage: 'cancel',
    },
});

const validate = values => {
    const errors = {};
    const requiredFields = ['nisba', 'aNisba'];
    requiredFields.forEach(field => {
        if (!values[field]) {
            errors[field] = 'required';
        }
    });

    return errors;
};

const Form = ({
    selectedNisba,
    handleSubmit,
    pristine,
    submitting,
    intl: { formatMessage },
    hiddenFields = false,
}) => {
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <DiacriticsWithArabicKeyBoard />
                {formFields.map((label, index) => {
                    const biLang = label.english && label.arabic && !label.dir;
                    const rtl = label.dir === 'rtl';
                    const ltr = label.dir === 'ltr';
                    return (
                        <div key={index}>
                            {biLang && (
                                <div className="row">
                                    <div className="col-sm-6">
                                        <Field
                                            name={Object.keys(label.english)[0]}
                                            component={
                                                label.multiLine
                                                    ? renderMultiLineTextField
                                                    : renderTextField
                                            }
                                            label={
                                                Object.values(label.english)[0]
                                            }
                                            placeholder={label.placeholder}
                                            type={label.type}
                                        />
                                    </div>
                                    <div dir="rtl" className="col-sm-6">
                                        <Field
                                            name={Object.keys(label.arabic)[0]}
                                            component={
                                                label.multiLine
                                                    ? renderMultiLineTextField
                                                    : renderTextField
                                            }
                                            label={
                                                Object.values(label.arabic)[0]
                                            }
                                            placeholder={label.placeholder}
                                            type={label.type}
                                        />
                                    </div>
                                </div>
                            )}
                            {rtl && (
                                <div className="row">
                                    <div className="col-sm-6">
                                        <label>
                                            {Object.values(label.english)[0]}
                                        </label>
                                    </div>
                                    <div dir="rtl" className="col-sm-6">
                                        <Field
                                            name={Object.keys(label.arabic)[0]}
                                            component={
                                                label.multiLine
                                                    ? renderMultiLineTextField
                                                    : renderTextField
                                            }
                                            label={
                                                Object.values(label.arabic)[0]
                                            }
                                            placeholder={label.placeholder}
                                            type={label.type}
                                        />
                                    </div>
                                </div>
                            )}
                            {ltr && (
                                <div className="row">
                                    <div className="col-sm-6">
                                        <Field
                                            name={Object.keys(label.english)[0]}
                                            component={
                                                label.multiLine
                                                    ? renderMultiLineTextField
                                                    : renderTextField
                                            }
                                            label={
                                                Object.values(label.english)[0]
                                            }
                                            placeholder={label.placeholder}
                                            type={label.type}
                                        />
                                    </div>
                                    <div dir="rtl" className="col-sm-6">
                                        <label>
                                            {Object.values(label.arabic)[0]}
                                        </label>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
                {hiddenFields &&
                    hiddenFormFields.map(item => (
                        <Field
                            key={item}
                            name={item}
                            type="hidden"
                            component="input"
                        />
                    ))}
                <div>
                    <button
                        className="btn btn-outline-primary"
                        disabled={pristine || submitting}
                        type="submit"
                    >
                        <i className="fas fa-plus" />{' '}
                        {formatMessage(messages.add)}
                    </button>{' '}
                    <Link
                        to={
                            selectedNisba
                                ? `/nisbas/${selectedNisba.id}`
                                : '/nisbas'
                        }
                        className="btn btn-outline-secondary"
                    >
                        {formatMessage(messages.cancel)}
                    </Link>
                </div>
            </form>
        </div>
    );
};

export default injectIntl(
    connect(({ nisbas: { selectedNisba } }) => ({
        initialValues: selectedNisba,
        selectedNisba,
    }))(
        withForm(Form, addNisba, validate)
    )
);
