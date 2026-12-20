import React from 'react';

import { Navigate, Route, Routes } from 'react-router-dom';
import { Routed } from '../../router';

import { injectIntl, defineMessages } from '../../intl';

import UpdateAccount from '../../containers/UpdateAccount';

import Logins from '../../containers/Logins';

import Users from '../../containers/Users';

import AccountInfo from '../../containers/AccountInfo';

import AdminMenu from '../../containers/AdminMenu';

import CrossReferences from '../../containers/CrossReferences';

import Breadcrumb from '../shared/Breadcrumb';

const messages = defineMessages({
    pageTitle: {
        id: 'app.search.dashboard.page.title',
        defaultMessage: 'Dashboard',
    },
});

const AccountPage = ({ location, intl: { formatMessage } }) => {
    return (
        <Routes>
            <Route path="x-references/*" element={<Routed component={CrossReferences} />} />
            <Route path="update-account" element={<Routed component={UpdateAccount} />} />
            <Route path="logins" element={<Routed component={Logins} />} />
            <Route path="users/*" element={<Routed component={Users} />} />
            <Route
                path="index"
                element={
                    <div>
                        <Breadcrumb
                            items={[
                                { link: '/', label: 'home' },
                                {
                                    link: '',
                                    label: formatMessage(messages.pageTitle),
                                },
                            ]}
                        />

                        <h1>{formatMessage(messages.pageTitle)}</h1>
                        <AdminMenu />

                        <AccountInfo />
                    </div>
                }
            />
            <Route index element={<Navigate to="index" state={{ from: location }} replace />} />
        </Routes>
    );
};

export default injectIntl(AccountPage);
