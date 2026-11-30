import { useState } from "react";
import { request } from 'tanbal-utils';

const useDataManager = (url) => {
    const [data, setData] = useState([]);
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

    const add = async (
        data,
        successCallback = () => {},
        failCallback = () => {},
        finallyCallback = () => {},
    ) => {
        try {
            const result = await request(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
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

    const update = async (
        id,
        newData,
        successCallback = () => {},
        failCallback = () => {},
        finallyCallback = () => {},
    ) => {

        try {
            const result = await request(`${url}/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newData),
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

    const updateMultiple = async (
        updates,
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
                body: JSON.stringify(updates),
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
        id,
        successCallback = () => {},
        failCallback = () => {},
        finallyCallback = () => {},
    ) => {
        try {
            const result = await request(`${url}/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(id),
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

    const get = (
        which,
        key = 'id',
    ) => {
        return data.find(item => item[key] === which);
    }

    return [data, status, {
        load,
        add,
        update,
        updateMultiple,
        remove,
        get,
    }];
}

export default { useDataManager };