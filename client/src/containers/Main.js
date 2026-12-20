import React from 'react';

import { connect } from 'react-redux';

import { BrowserRouter as Router } from 'react-router-dom';

import IntlCreator from './IntlCreator';

import App from '../components/App';

import { fetchUserIfNeeded } from '../actions/authActions';

function Main({ dispatch, locale }) {
    React.useEffect(() => {
        dispatch(fetchUserIfNeeded());
    }, [dispatch]);

    React.useLayoutEffect(() => {
        document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    }, [locale]);

    return (
        <IntlCreator locale={locale}>
            <span>
                <Router>
                    <App />
                </Router>
            </span>
        </IntlCreator>
    );
}

export default connect(({ locale }) => ({ locale }))(Main);
