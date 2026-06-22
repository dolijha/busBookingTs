"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const userRoute_1 = __importDefault(require("./routes/userRoute"));
const app = (0, express_1.default)();
const port = process.env.PORT || 8080;
app.use(express_1.default.json());
app.use("/api/user", userRoute_1.default);
app.get("/", (req, res) => {
    res.send("hello doli");
});
app.listen(port, () => {
    console.log(`server is listening on port ${port}`);
});
//# sourceMappingURL=index.js.map