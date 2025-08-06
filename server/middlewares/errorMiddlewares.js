class ErrorHandler extends Error{
    constructor(message, statusCode){
        super(message);
        this.statusCode = statusCode;
    }
}

export const errorMiddleware = (err, req, res, next) =>{
    err.message = err.message || "internal server Error";
    err.statusCode = err.statusCode || 500;

    if(err.code === 11000){
        const statusCode = 400;
        const message = `Duplicate field value Entered`;
        err = new ErrorHandler(message, statusCode)
    }

    if(err.name === "jsonWebTokenError"){
        const statusCode = 400;
        const message = `json Token is invalid Try again`;
        err = new ErrorHandler(message, statusCode)
    }

    if(err.name === "TokenExpiredError"){
        const statusCode = 400;
        const message = `json Token is invalid Try again`;
        err = new ErrorHandler(message, statusCode)
    }

    if(err.name === "CastError"){
        const statusCode = 400;
        const message = `Resource not found Invalid: ${err.path}`;
        err = new ErrorHandler(message, statusCode)
    }
    

    const errorMessage = err.errorMessage
    ?Object.values(err.error)
    .map((error) => error.message)
    .join(" ")
    :err.message;


    return res.status(err.statusCode).json({
        success: false,
        message: errorMessage,
    });
};

export default ErrorHandler;