import { useEffect, useState } from "react";

export function useCurrentHash() {
    const [currentHash, setCurrentHash] = useState('');
    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash;
            const category = hash.split('/').filter(Boolean).pop() || '';
            setCurrentHash(category);
        };
        handleHashChange();
        window.addEventListener('hashchange', handleHashChange);
        return () => {
            window.removeEventListener('hashchange', handleHashChange);
        };
    }, []);
    return { currentHash }
}