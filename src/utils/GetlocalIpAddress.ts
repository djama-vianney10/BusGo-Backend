import os from "os";

export const getLocalIpAddress = (): string => {
  const interfaces = os.networkInterfaces();
  
  console.log("🔍 Interfaces réseau détectées:", interfaces); // ✅ DEBUG

  for (const name of Object.keys(interfaces)) {
    const iface = interfaces[name];
    if (iface) {
      for (const alias of iface) {
        console.log(`📍 Interface: ${name}, Adresse: ${alias.address}, Famille: ${alias.family}, Interne: ${alias.internal}`); // ✅ DEBUG
        
        // Filtrer les adresses IPv4 et ignorer localhost
        if (alias.family === "IPv4" && !alias.internal) {
          console.log(`✅ IP sélectionnée: ${alias.address}`);
          return alias.address;
        }
      }
    }
  }
  
  console.warn("⚠️ Aucune IP trouvée, utilisation de localhost");
  return "localhost";
};