"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.configurePassport = configurePassport;
const passport_jwt_1 = __importDefault(require("passport-jwt"));
const JwtStrategy = passport_jwt_1.default.Strategy;
const ExtractJwt = passport_jwt_1.default.ExtractJwt;
function configurePassport(passport, authService, jwtSecret) {
    passport.use(new JwtStrategy({
        jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
        secretOrKey: jwtSecret,
    }, async (payload, done) => {
        try {
            const user = await authService.getUserById(Number(payload.sub));
            if (!user) {
                done(null, false);
                return;
            }
            done(null, user);
        }
        catch (error) {
            done(error, false);
        }
    }));
}
