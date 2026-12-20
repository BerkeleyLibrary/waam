import React from 'react';

import { Link, NavLink } from 'react-router-dom';

import { connect } from 'react-redux';

import { Navbar, Nav, NavDropdown, Alert } from 'react-bootstrap';

import { injectIntl, defineMessages } from '../intl';

import { isUCB } from '../config/config';

import { changeLocale } from '../actions/locale';

const messages = defineMessages({
    appName: {
        id: 'app.name',
        defaultMessage: 'West African Arabic Manuscript Project',
    },
    home: {
        id: 'app.header.page.home',
        defaultMessage: 'Home',
    },
    about: {
        id: 'app.header.page.about',
        defaultMessage: 'About',
    },
    collections: {
        id: 'app.header.page.collections',
        defaultMessage: 'Collections',
    },
    history: {
        id: 'app.header.page.history',
        defaultMessage: 'History',
    },
    headings: {
        id: 'app.header.page.headings',
        defaultMessage: 'Subject Headings',
    },
    search: {
        id: 'app.header.page.search',
        defaultMessage: 'Search',
    },
    searchTitles: {
        id: 'app.header.page.search.titles',
        defaultMessage: 'Search records',
    },
    searchAuthors: {
        id: 'app.header.page.search.authors',
        defaultMessage: 'Search authors',
    },
    searchSubjects: {
        id: 'app.header.page.search.subjects',
        defaultMessage: 'Search subjects',
    },
    searchNisbas: {
        id: 'app.header.page.search.nisbas',
        defaultMessage: 'Search nisbas',
    },
    dashboard: {
        id: 'app.header.page.dashboard',
        defaultMessage: 'Dashboard',
    },
    accountInfo: {
        id: 'app.header.page.account.info',
        defaultMessage: 'Account info',
    },
    xref: {
        id: 'app.header.page.xref',
        defaultMessage: 'X-references',
    },
    users: {
        id: 'app.header.page.users',
        defaultMessage: 'Users',
    },
    loginActivities: {
        id: 'app.header.page.login.activities',
        defaultMessage: 'Login activities',
    },
    logout: {
        id: 'app.header.page.logout',
        defaultMessage: 'Logout',
    },
    login: {
        id: 'app.header.page.login',
        defaultMessage: 'Login',
    },
    signUp: {
        id: 'app.header.page.sign.up',
        defaultMessage: 'Sign up',
    },
    language_ar: {
        id: 'app.header.language.ar',
        defaultMessage: 'Arabic',
    },
    language_ar_native: {
        id: 'app.header.language.ar.native',
        defaultMessage: 'العربية',
    },
    language_en: {
        id: 'app.header.language.en',
        defaultMessage: 'English',
    },
    language_en_native: {
        id: 'app.header.language.en.native',
        defaultMessage: 'English',
    },
});

const HeaderMenu = ({ user, locale, onLocaleChange, intl: { formatMessage } }) => {
    return (
        <div>
            <Navbar expand="md">
                <Navbar.Brand>
                    <Link to="/home">
                        <img src="/img/logo.gif" alt={formatMessage(messages.appName)} />
                    </Link>
                </Navbar.Brand>
                <Navbar.Toggle />
                <Navbar.Collapse className="justify-content-end">
                    <Nav>
                        <Nav.Link as={NavLink} to="/home">
                            {formatMessage(messages.home)}
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/subject-headings">
                            {formatMessage(messages.headings)}
                        </Nav.Link>
                        <NavDropdown title={formatMessage(messages.about)} id="about-nav-dropdown">
                            <NavDropdown.Item as={NavLink} to="/about/index">
                                {formatMessage(messages.about)}
                            </NavDropdown.Item>
                            <NavDropdown.Item as={NavLink} to="/about/collections">
                                {formatMessage(messages.collections)}
                            </NavDropdown.Item>
                            <NavDropdown.Item as={NavLink} to="/about/history">
                                {formatMessage(messages.history)}
                            </NavDropdown.Item>
                        </NavDropdown>
                        <NavDropdown
                            title={formatMessage(messages.search)}
                            id="search-nav-dropdown"
                        >
                            <NavDropdown.Item as={NavLink} to="/titles">
                                {formatMessage(messages.searchTitles)}
                            </NavDropdown.Item>
                            <NavDropdown.Item as={NavLink} to="/authors">
                                {formatMessage(messages.searchAuthors)}
                            </NavDropdown.Item>
                            <NavDropdown.Item as={NavLink} to="/subjects">
                                {formatMessage(messages.searchSubjects)}
                            </NavDropdown.Item>
                            <NavDropdown.Item as={NavLink} to="/nisbas">
                                {formatMessage(messages.searchNisbas)}
                            </NavDropdown.Item>
                        </NavDropdown>
                        {user && (
                            <NavDropdown
                                title={formatMessage(messages.dashboard)}
                                id="my-dashboard-nav-dropdown"
                            >
                                <NavDropdown.Item as={NavLink} to="/dashboard/index">
                                    {formatMessage(messages.accountInfo)}
                                </NavDropdown.Item>
                                {user.admin && (
                                    <NavDropdown.Item as={NavLink} to="/dashboard/x-references">
                                        {formatMessage(messages.xref)}
                                    </NavDropdown.Item>
                                )}
                                {user.admin && (
                                    <NavDropdown.Item as={NavLink} to="/dashboard/users">
                                        {formatMessage(messages.users)}
                                    </NavDropdown.Item>
                                )}
                                {user.admin && (
                                    <NavDropdown.Item as={NavLink} to="/dashboard/logins">
                                        {formatMessage(messages.loginActivities)}
                                    </NavDropdown.Item>
                                )}
                                <NavDropdown.Item as={NavLink} to="/logout">
                                    {formatMessage(messages.logout)}
                                </NavDropdown.Item>
                            </NavDropdown>
                        )}
                        {!user && !isUCB && (
                            <Nav.Link as={NavLink} to="/login">
                                {formatMessage(messages.login)}
                            </Nav.Link>
                        )}
                        {!user && !isUCB && (
                            <Nav.Link as={NavLink} to="/sign-up">
                                {formatMessage(messages.signUp)}
                            </Nav.Link>
                        )}
                        <Nav.Link
                            onClick={() => onLocaleChange(locale === 'ar' ? 'en' : 'ar')}
                            className="language"
                        >
                            {locale === 'ar'
                                ? formatMessage(messages.language_en_native)
                                : formatMessage(messages.language_ar_native)}
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Navbar>
            {user &&
                user.admin &&
                isUCB &&
                document.location.pathname.search(/\/edit|\/add/g) > -1 && (
                    <Alert variant="warning">
                        <strong>Hey, {user.name}</strong>! please avoid making edits on this domain.
                        click{' '}
                        <a href="http://stage.westafricanmanuscripts.org/home">here instead.</a>
                    </Alert>
                )}
        </div>
    );
};

function mapStateToProps(state) {
    const {
        auth: { user },
        locale,
    } = state;
    return {
        user,
        locale,
    };
}

const mapDispatchToProps = (dispatch) => {
    return {
        onLocaleChange: (locale) => {
            dispatch(changeLocale(locale));
        },
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(injectIntl(HeaderMenu));
