import { useState } from "react";
import { request } from 'tanbal-utils';

const useNestedDataManager = (url) => {
    const [data, setData] = useState({});
    const [status, setStatus] = useState('idle');

    const load = async (
        changeStatus = true,
        successCallback = () => {},
        failCallback = () => {},
        finallyCallback = () => {},
    ) => {
        try {
            if (changeStatus) setStatus('loading');
            const result = await request(url);
            setData(result.data);
            if (changeStatus) setStatus('loaded');
            successCallback(result.data);
        }
        catch (error) {
            if (changeStatus) setStatus('failed');
            failCallback(error);
            throw error;
        }
        finally {
            finallyCallback();
        }
    }

    const get = (
        path,
        defaultValue = null,
    ) => {
        return path.split('.').reduce((current, key) => {
            return current?.[key];
        }, data) ?? defaultValue;
    }

    const set = async (
        path,
        value,
        successCallback = () => {},
        failCallback = () => {},
        finallyCallback = () => {},
    ) => {
        try {
            const result = await request(url, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ path, value }),
            });
            await load(false);
            successCallback(result);
            return result;
        }
        catch (error) {
            failCallback(error);
            throw error;
        }
        finally {
            finallyCallback();
        }
    }

    const remove = async (
        path,
        successCallback = () => {},
        failCallback = () => {},
        finallyCallback = () => {},
    ) => {
        try {
            const result = await request(url, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ path }),
            });
            await load(false);
            successCallback(result);
            return result;
        }
        catch (error) {
            failCallback(error);
            throw error;
        }
        finally {
            finallyCallback();
        }
    }

    return [data, status, {
        load,
        get,
        set,
        remove,
    }];
}

export default useNestedDataManager;