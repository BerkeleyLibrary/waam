import React from 'react';
import { Form } from 'react-final-form';
import arrayMutators from 'final-form-arrays';
import { useDispatch } from 'react-redux';

export default function withForm(Component, action, validate, resetOnSuccess = false) {
    return function ConnectedForm(props) {
        const dispatch = useDispatch();
        return (
            <Form
                initialValues={props.initialValues}
                mutators={arrayMutators}
                validate={validate}
                validateOnBlur={props.validateOnBlur}
                onSubmit={
                    action
                        ? async (values, form) => {
                              const success = await dispatch(action(values, props.history));
                              if (resetOnSuccess && success) form.restart();
                          }
                        : props.onSearch
                }
            >
                {({ form, handleSubmit, pristine, submitting }) => (
                    <Component
                        {...props}
                        handleSubmit={handleSubmit}
                        pristine={pristine}
                        submitting={submitting}
                        change={form.change}
                        reset={() => form.restart()}
                    />
                )}
            </Form>
        );
    };
}
