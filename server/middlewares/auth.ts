import { Request, Response, NextFunction } from 'express';

const protect = async (req: Request, res: Response, next: NextFunction) => {
    const { isLoggedIn, userId } = req.session;

    if (!isLoggedIn || !userId) {
        return res.status(401).json({ message: 'You are not logged in' });
    }

    next();
};
//akshat aren akshat aren akshat aren
//adhlwaf
const fun=(a,b){
    return a+b;
}
fun(1,2);

export default protect;
