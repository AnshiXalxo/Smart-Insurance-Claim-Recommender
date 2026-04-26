export const requestLogger = (req, _res, next) => {
	const startedAt = Date.now();
	console.log(`[request] ${req.method} ${req.originalUrl}`);
	resOnFinish(req, startedAt);
	next();
};

const resOnFinish = (req, startedAt) => {
	const onFinish = () => {
		const elapsed = Date.now() - startedAt;
		console.log(`[response] ${req.method} ${req.originalUrl} - ${elapsed}ms`);
		req.res?.removeListener("finish", onFinish);
	};
	req.res?.on("finish", onFinish);
};

export const notFoundHandler = (req, res, _next) => {
	res.status(404).json({
		error: "Not Found",
		path: req.originalUrl,
	});
};

export const errorHandler = (err, _req, res, _next) => {
	console.error("[error]", err?.message || err);
	res.status(err?.status || 500).json({
		error: err?.message || "Internal Server Error",
	});
};





