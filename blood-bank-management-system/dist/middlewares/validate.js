export const validate = (schema) => (req, _res, next) => {
    const result = schema.safeParse({
        body: req.body,
        query: req.query,
        params: req.params,
    });
    if (!result.success) {
        const details = result.error.issues.map((i) => i.message);
        const err = new Error(`Validation failed: ${details.join(", ")}`);
        err.statusCode = 400;
        err.details = details;
        return next(err);
    }
    if (result.data.body !== undefined)
        req.body = result.data.body;
    if (result.data.query !== undefined)
        req.query = result.data.query;
    if (result.data.params !== undefined)
        req.params = result.data.params;
    return next();
};
//# sourceMappingURL=validate.js.map