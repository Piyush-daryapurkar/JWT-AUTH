import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000/api";

export const registerUser = async (userData) => {
    try {
        const response = await axios.post(`${BASE_URL}/register`,userData);
        return response.data;
    }
    catch (error) {
    console.log(error);

    if (error.response) {
        throw error.response.data;
    }

    throw error.message;
}
};


export const loginUser = async (userData) => {
    const response = await axios.post(
        `${BASE_URL}/login`,
        userData
    );
  return response.data;
};