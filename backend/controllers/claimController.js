import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PYTHON_BIN = process.env.PYTHON_BIN || process.env.PYTHON_PATH || "python";
const PYTHON_SCRIPT = process.env.PYTHON_SCRIPT || path.resolve(__dirname, "..", "..", "ml", "main.py");

const normalizeSmoker = (value) => {
	if (typeof value === "number") return value > 0 ? 1 : 0;
	if (typeof value === "boolean") return value ? 1 : 0;
	if (typeof value === "string") {
		const v = value.trim().toLowerCase();
		return v === "1" || v === "true" || v === "yes" ? 1 : 0;
	}
	return 0;
};

const invokePythonPredict = (payload) =>
	new Promise((resolve, reject) => {
		const pythonProcess = spawn(PYTHON_BIN, [PYTHON_SCRIPT, "predict"], {
			cwd: path.resolve(__dirname, "..", ".."),
			env: { ...process.env, PYTHONUNBUFFERED: "1" },
		});

		let stdout = "";
		let stderr = "";

		pythonProcess.stdout.on("data", (data) => {
			stdout += data.toString();
		});

		pythonProcess.stderr.on("data", (data) => {
			stderr += data.toString();
		});

		pythonProcess.on("error", (err) => reject(err));

		pythonProcess.on("close", (code) => {
			if (code !== 0) {
				return reject(new Error(stderr || `Python process exited with code ${code}`));
			}
			try {
				const parsed = JSON.parse(stdout);
				return resolve(parsed);
			} catch (err) {
				return reject(new Error(`Unable to parse Python response: ${err.message}. Output: ${stdout}`));
			}
		});

		pythonProcess.stdin.write(JSON.stringify(payload));
		pythonProcess.stdin.end();
	});

const determinePlan = (predicted) => {
	if (predicted < 10000) return "Basic Plan";
	if (predicted <= 20000) return "Silver Plan";
	return "Gold Plan";
};

export const predictClaim = async (req, res, next) => {
	try {
		const { age, bmi, smoker } = req.body || {};

		const parsedAge = Number(age);
		const parsedBmi = Number(bmi);
		const parsedSmoker = normalizeSmoker(smoker);

		if (!Number.isFinite(parsedAge) || parsedAge <= 0) {
			return res.status(400).json({ error: "Invalid or missing 'age'." });
		}

		if (!Number.isFinite(parsedBmi) || parsedBmi <= 0) {
			return res.status(400).json({ error: "Invalid or missing 'bmi'." });
		}

		const payload = { age: parsedAge, bmi: parsedBmi, smoker: parsedSmoker };
		const pythonResult = await invokePythonPredict(payload);

		const predictedClaim = Math.max(0, Number(pythonResult?.predicted_claim ?? pythonResult?.predictedClaim ?? NaN));

		if (!Number.isFinite(predictedClaim)) {
			throw new Error("Python script returned an invalid predicted claim value.");
		}

		const recommendedPlan = determinePlan(predictedClaim);

		return res.json({
			predictedClaim: Math.round(predictedClaim),
			recommendedPlan,
		});
	} catch (err) {
		return next(err);
	}
};