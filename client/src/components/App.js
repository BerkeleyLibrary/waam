import React from 'react';

import Header from '../containers/Header';
import Footer from './shared/Footer';
import routes from '../routes';
import PageBoundary from './PageBoundary';
import { GOOGLE_ANALYTICS_ACCOUNT_ID } from '../config/config';

import { useLocation } from 'react-router-dom';

import ReactGA from 'react-ga4';

ReactGA.initialize(GOOGLE_ANALYTICS_ACCOUNT_ID);

const logPageView = () => {
    ReactGA.set({ page: window.location.pathname });
    ReactGA.send({ hitType: 'pageview', page: window.location.pathname });
    window.scrollTo(0, 0);
};

export default function App() {
    const location = useLocation();
    React.useEffect(logPageView, [location]);
    const isHome = location.pathname === '/home';

    const cssClassName = isHome ? 'main-content home' : 'main-content';

    return (
        <div>
            <Header />
            <div className="container">
                <div className="content-container">
                    <div className={cssClassName}>
                        <PageBoundary location={location}>{routes}</PageBoundary>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}
