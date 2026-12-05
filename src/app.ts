import express, { Request, Response } from "express"

function createApp() {
    const app = express();

    app.use(express.json()); // middleware

    app.get("/", (req: Request, res: Response) => {
        res.status(200).json({ place: "quinta-aula" });
    });

    return app;
}

export default createApp;