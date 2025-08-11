import dotenv from 'dotenv';
import User from '../models/user.js';

dotenv.config();

export default class ApiConfig {
    static #defaultHeaders = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    };

    static unauth() {
        return {
            baseURL: `http://${process.env.API_URL}`,
            headers: this.#defaultHeaders,
        };
    };

    static auth(user) {
        return {
            baseURL: `http://${process.env.API_URL}`,
            headers: this.#defaultHeaders,
            auth: {
                username: user.username,
                password: user.password,
            }
        }
    }
}