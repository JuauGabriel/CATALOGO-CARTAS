export const logMiddleware = (req, res, next) => {

    console.log("==========");

    console.log("Método:", req.method);

    console.log("URL:", req.url);

    console.log("==========");

    next();

};