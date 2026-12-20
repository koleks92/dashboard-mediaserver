const si = require("systeminformation");

async function getSystemStats() {
  let cpuBrand;
  let cpuCores;
  let cpuThreads;
  let cpuSpeed;
  let cpuTemp;
  let netRx;
  let netTx;
  let cpuLoad;
  let memTotal;
  let memAvailable;
  let hostname;
  let ip;

  const wantedMounts = {
    "/": "/",
    "/host/mnt/media": "/mnt/media",
  };

  try {
    // CPU
    const currentLoad = await si.currentLoad();
    cpuLoad = currentLoad.currentLoad;

    const cpuInfo = await si.cpu();
    cpuBrand = cpuInfo.brand;
    cpuCores = cpuInfo.physicalCores;
    cpuThreads = cpuInfo.cores;
    cpuSpeed = cpuInfo.speed;

    const cpuTemperature = await si.cpuTemperature();
    cpuTemp = cpuTemperature.main;

    // Memory
    const memory = await si.mem();
    memTotal = memory.total;
    memAvailable = memory.available;

    // Host
    const host = await si.osInfo();
    hostname = process.env.SERVER_NAME ?? host.hostname;
    ip = process.env.SERVER_IP;

    // Network
    const netStats = await si.networkStats();
    netRx = netStats[0].rx_sec;
    netTx = netStats[0].tx_sec;

    // Disks
    const disksData = await si.fsSize();
    const disks = disksData
      .filter((d) => Object.hasOwn(wantedMounts, d.mount))
      .map((d) => ({
        mount: wantedMounts[d.mount],
        total: d.size,
        used: d.used,
        free: d.available,
      }));

    return {
      cpuLoad: Math.round(cpuLoad),
      cpuBrand: cpuBrand,
      cpuCores: cpuCores,
      cpuThreads: cpuThreads,
      cpuSpeed: cpuSpeed,
      cpuTemp: cpuTemp,
      memTotal: memTotal,
      memAvailable: memAvailable,
      memUsed: memTotal - memAvailable,
      hostname: hostname,
      ip: ip,
      uptime: si.time().uptime,
      disks: disks,
      netRx: netRx,
      netTx: netTx,
    };
  } catch (err) {
    console.error(err);
    throw err;
  }
}

module.exports = { getSystemStats };
