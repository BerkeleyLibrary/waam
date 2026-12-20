import React from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

// Supply navigation and route parameters to the existing class components.
export function Routed({ component: Component, ...props }) {
    const navigate = useNavigate();
    const location = useLocation();
    const params = useParams();
    const history = { push: navigate, goBack: () => navigate(-1) };
    return <Component {...props} location={location} match={{ params }} history={history} />;
}

export function withRouter(Component) {
    return (props) => <Routed component={Component} {...props} />;
}
