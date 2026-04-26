import passportJwt from 'passport-jwt';
import { PassportStatic } from 'passport';
import { AuthService } from '../services/AuthService';

const JwtStrategy = passportJwt.Strategy;
const ExtractJwt = passportJwt.ExtractJwt;

export function configurePassport(
  passport: PassportStatic,
  authService: AuthService,
  jwtSecret: string,
): void {
  passport.use(
    new JwtStrategy(
      {
        jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
        secretOrKey: jwtSecret,
      },
      async (payload, done) => {
        try {
          const user = await authService.getUserById(Number(payload.sub));

          if (!user) {
            done(null, false);
            return;
          }

          done(null, user);
        } catch (error) {
          done(error, false);
        }
      },
    ),
  );
}