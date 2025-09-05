import axios from "axios";
import {URL_USERS} from "../const/URLS";

export async function getUsers() {
    const response = await axios.get(URL_USERS)
    return response.data;
}
export async function addUser(newUser) {
    const response = await axios.post(URL_USERS, newUser);
    return response.data;
}