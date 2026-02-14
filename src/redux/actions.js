import { nanoid } from "nanoid";

export const addContact = (name, number) => ({
    type: "contacts/addContact",
    payload: {
        id: nanoid(8),
        name,
        number,
    },
});

export const deleteContact = id => ({
    type: "contacts/deleteContact",
    payload: id,
});

export const restoreContact = id => ({
    type: "contacts/restoreContact",
    payload: id,
});

export const setFilter = value => ({
    type: "filters/setFilter",
    payload: value,
});
