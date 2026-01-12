import React from 'react';
import { Route, RouteProps } from 'react-router-dom';
import type { ComponentType } from 'react';

interface ProtectedRouteProps extends RouteProps {
    component: ComponentType<any>;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ component: Component, ...rest }) => {
    return (
        <Route
            {...rest}
            render={(props) => <Component {...props} />}
        />
    );
};

export default ProtectedRoute;