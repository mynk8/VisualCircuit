
import React, { useState, useEffect } from 'react';

// Type definitions for internal state
interface DialogInstance {
    id: string;
    Component: React.ComponentType<any>;
    props: any;
    resolve: (value: any) => void;
    reject: (reason: any) => void;
}

// Global state for dialogs
let dialogs: DialogInstance[] = [];
let listeners: ((dialogs: DialogInstance[]) => void)[] = [];

// Notify all listeners of state changes
const notify = () => {
    listeners.forEach((listener) => listener([...dialogs]));
};

// HOC to wrap resolving/rejecting logic
const withPromise = (Component: React.ComponentType<any>, resolve: (val: any) => void, reject: (err: any) => void, id: string) => {
    return (props: any) => (
        <Component
            {...props}
            onResolve={(val: any) => {
                resolve(val);
                closeDialog(id);
            }}
            onReject={(err: any) => {
                reject(err);
                closeDialog(id);
            }}
        />
    );
};

// Function to close a dialog by ID
const closeDialog = (id: string) => {
    dialogs = dialogs.filter((d) => d.id !== id);
    notify();
};

/**
 * Container component to render all open dialogs.
 * Place this at the root of your application (e.g., in App.tsx).
 */
export const ModalContainer: React.FC = () => {
    const [mountedDialogs, setMountedDialogs] = useState<DialogInstance[]>([]);

    useEffect(() => {
        const listener = (d: DialogInstance[]) => setMountedDialogs(d);
        listeners.push(listener);
        return () => {
            listeners = listeners.filter((l) => l !== listener);
        };
    }, []);

    return (
        <>
            {mountedDialogs.map(({ id, Component, props, resolve, reject }) => {
                // We wrap the component to inject onResolve/onReject which also closes the dialog
                const WrappedComponent = withPromise(Component, resolve, reject, id);
                return <WrappedComponent key={id} {...props} isOpen={true} />;
            })}
        </>
    );
};

/**
 * Creates a promise-based dialog function.
 * @param Component The component to render as a dialog.
 * @returns A function that, when called, opens the dialog and returns a Promise.
 */
export function create<P, R = any>(Component: React.ComponentType<P & InstanceProps<R>>) {
    return (props: P): Promise<R> => {
        return new Promise((resolve, reject) => {
            const id = Math.random().toString(36).substr(2, 9);
            dialogs = [...dialogs, { id, Component, props, resolve, reject }];
            notify();
        });
    };
}

/**
 * Props injected into the dialog component.
 */
export interface InstanceProps<T> {
    isOpen: boolean;
    onResolve: (data: T) => void;
    onReject: (error?: any) => void;
}
