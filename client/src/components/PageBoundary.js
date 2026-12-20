import React from 'react';

export default class PageBoundary extends React.Component {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    componentDidUpdate(previous) {
        if (this.state.failed && previous.location !== this.props.location) {
            this.setState({ failed: false });
        }
    }

    render() {
        return this.state.failed
            ? <div>Sorry, there was a problem loading the page.</div>
            : this.props.children;
    }
}
