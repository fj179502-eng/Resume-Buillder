import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRoute from "./route/authRoute.js"
import jobRoute from "./route/jobRoute.js";
import resumeRoute from "./route/resumeRoute.js";
import applicationRoute from "./route/applicationRoute.js";
import skillRoute from "./route/skillRoute.js";
import ExperienceRoute from "./route/experienceRoute.js";
import educationRoute from "./route/educationRoute.js";

const PORT = process.env.PORT || 4000;
const app = express();

app.use(express.json());
app.use(cors());
app.use("/api", authRoute);
app.use("/api/job", jobRoute);
app.use("/api/resume", resumeRoute);
app.use("/api/application", applicationRoute);
app.use("/api/skill", skillRoute);
app.use("/api/experience", ExperienceRoute);
app.use("/api/education", educationRoute);

app.listen(PORT, () => {
    console.log(`Server id running on the port http://localhost:${PORT}`);
});
