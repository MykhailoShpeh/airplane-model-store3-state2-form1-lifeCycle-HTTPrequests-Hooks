import axios from "axios"

import { sortsAircrafts } from "@/services";

//? Константи для створення url:
const BASE_URL = "http://localhost:3000/";

const ENDPOINT_AIRCRAFTS_DB = "aircraftsDB"; //* незмінна DB (тільки для читання), для оновлення карток в початковий стан

const ENDPOINT_AIRCRAFTS = "aircraftsHooks";
// const ENDPOINT_AIRCRAFTS = "aircrafts1"; //! ❌ викликає помилку 404

const ENDPOINT_USERS_AIRCRAFTS = "usersAircrafts";
// const ENDPOINT_USERS_AIRCRAFTS = "usersAircrafts1"; //! ❌ викликає помилку 404

const ENDPOINT_USERS_AIRCRAFTS_TEST = "usersAircraftsTest"; //todo: тестова DB для налаштування логіки запитів
// const ENDPOINT_USERS_AIRCRAFTS_TEST = "usersAircraftsTest1"; //! ❌ викликає помилку 404

// export async function fetchAircrafts() {
//     const url = `${BASE_URL}${ENDPOINT_AIRCRAFTS}`;

//     try {
//         const response = await axios.get(`${url}`);
//         console.log("🅰️xios==>✅response:", response);

//         return sortsAircrafts(response.data);
//     } catch (err) {
//         console.log("🅰️xios==>❌error-(інша помилка):", err);
//         throw err;
//     }
// }


//? Запит GET на "http://localhost:3000/aircrafts"
export async function fetchAircrafts() {
  const url = `${BASE_URL}${ENDPOINT_AIRCRAFTS}`;

  try {
    const response = await axios.get(url);
    console.log("🅰️xios==>✅response-GETaircrafts:", response);
    // return response.data;
    return aircraftsSort(response.data);
  } catch (error) {
    //! Помилка: Відсутня відповідь сервера
    if (!error.response) {
      console.log("🅰️xios==>❌error-GETaircrafts(Відсутня відповідь сервера):", error.response);
      throw new Error(`Відсутній зв'язок з сервером «aircrafts-DB»`);
    };
    //! Помилка: 404
    if (error.response?.status === 404) {
      console.log("🅰️xios==>❌error-GETaircrafts(404)", error);
      throw new Error(`Сервер не може знайти дані згідно з запитом: «${url}» ❓🙅‍♂️`);
    };
    //! Помилка: Інша помилка
    console.log("🅰️xios==>❌error-GETaircrafts(Інша помилка):", error);
    // console.log("🅰️🅰️xios==>❌error-GETaircrafts(Інша помилка)❌error.response:", error.response);
    // console.log("🅰️🅰️🅰️xios==>❌error-GETaircrafts(Інша помилка)❌error.response?.status:", error.response?.status);
    // console.log("🅰️🅰️🅰️xios==>❌error-GETaircrafts(Інша помилка)❌error.response?.data:", error.response?.data);
    throw error;
  };
};


export async function fetchUsersAircrafts() {
    const url = `${BASE_URL}${ENDPOINT_USERS_AIRCRAFTS_TEST}`; //todo: тестова DB для налаштування логіки запитів

    try {
        const response = await axios.get(`${url}`);
        console.log("🅰️xios==>✅response:", response);
        return response.data;
    } catch (err) {
        console.log("🅰️xios==>❌error-(інша помилка):", err);
        throw err;
    }
}

export async function updateUserSelectedModels(activeUserID, indicesSelectedModels) {
    const url = `${BASE_URL}${ENDPOINT_USERS_AIRCRAFTS_TEST}/${activeUserID}`;

    try {
        const response = await axios.patch(url, { indicesSelectedModels });
        console.log("🅰️xios==>✅response-PATCHusersAircrafts/userId:", response);
        return response.data;
    } catch (err) {
        //! Помилка: Інша помилка
        console.log("🅰️xios==>❌error-PATCHusersAircrafts/userId(Інша помилка):", error);

        throw err;
    }
}

// const api = {
//     fetchUsersAircrafts,
// };

// export default api;