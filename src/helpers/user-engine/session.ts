import { Token } from './token';
import {UserRole} from "../models/user/userRole";

export abstract class Session {
    isLoggedIn = false;
    isActive = false;
    token?: Token;

    abstract getUserRole(): UserRole;
}