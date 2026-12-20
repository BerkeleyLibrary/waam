import React, { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Routed } from './router';
import Loader from './components/shared/Loader';

const Home = lazy(() => import('./components/pages/Home'));
const About = lazy(() => import('./components/pages/About'));
const Help = lazy(() => import('./components/pages/Help'));
const FieldHelp = lazy(() => import('./components/pages/FieldSearchHelp'));
const Subjects = lazy(() => import('./containers/Subjects'));
const Authors = lazy(() => import('./containers/Authors'));
const LoginPage = lazy(() => import('./components/pages/LoginPage'));
const SignUpPage = lazy(() => import('./components/pages/SignUpPage'));
const LogoutPage = lazy(() => import('./containers/Logout'));
const AccountPage = lazy(() => import('./components/pages/AccountPage'));
const Manuscripts = lazy(() => import('./containers/Manuscripts'));
const NormalizedSubjects = lazy(() => import('./containers/NormalizedSubjects'));
const Nisbas = lazy(() => import('./containers/Nisbas'));
const NotFound = lazy(() => import('./components/pages/NotFound'));

function Redirect({ to }) {
    const from = useLocation();
    return <Navigate to={to} state={{ from }} replace />;
}

export default (
    <Suspense fallback={<Loader />}>
        <Routes>
            <Route path="/" element={<Redirect to="/home" />} />
            <Route path="/home" element={<Routed component={Home} />} />
            <Route path="/about/*" element={<Routed component={About} />} />
            <Route path="/help" element={<Routed component={Help} />} />
            <Route path="/field-help" element={<Routed component={FieldHelp} />} />
            <Route path="/dashboard/*" element={<Routed component={AccountPage} />} />
            <Route path="/authors/*" element={<Routed component={Authors} />} />
            <Route path="/login" element={<Routed component={LoginPage} />} />
            <Route path="/logout" element={<Routed component={LogoutPage} />} />
            <Route path="/nisbas/*" element={<Routed component={Nisbas} />} />
            <Route path="/subject-headings/*" element={<Routed component={NormalizedSubjects} />} />
            <Route path="/titles/*" element={<Routed component={Manuscripts} />} />
            <Route path="/sign-up" element={<Routed component={SignUpPage} />} />
            <Route path="/subjects/*" element={<Routed component={Subjects} />} />
            <Route path="*" element={<Routed component={NotFound} />} />
        </Routes>
    </Suspense>
);
