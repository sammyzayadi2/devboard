// server.js
import express from "express";
import cors from "cors";
import si from "systeminformation";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.static("public"));

app.get("/metrics", async (req, res) => {
  try {
    const cpu = await si.currentLoad();
    const mem = await si.mem();
    const osInfo = await si.osInfo();

    res.json({
      cpu: cpu.currentLoad.toFixed(1),
      memoryUsed: ((mem.used / mem.total) * 100).toFixed(1),
      os: osInfo.distro,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to get system info" });
  }
});

app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
