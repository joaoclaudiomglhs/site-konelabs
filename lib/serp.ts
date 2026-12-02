export const regioesSerp = [
  { id: "br", label: "Brasil", pais: "br", idioma: "pt", location: "Brazil" },
  { id: "bsb", label: "Brasília, DF", pais: "br", idioma: "pt", location: "Brasilia,Federal District,Brazil" },
  { id: "sp", label: "São Paulo, SP", pais: "br", idioma: "pt", location: "Sao Paulo,State of Sao Paulo,Brazil" },
  { id: "rj", label: "Rio de Janeiro, RJ", pais: "br", idioma: "pt", location: "Rio de Janeiro,State of Rio de Janeiro,Brazil" },
  { id: "bh", label: "Belo Horizonte, MG", pais: "br", idioma: "pt", location: "Belo Horizonte,State of Minas Gerais,Brazil" },
  { id: "ctb", label: "Curitiba, PR", pais: "br", idioma: "pt", location: "Curitiba,State of Parana,Brazil" },
  { id: "rec", label: "Recife, PE", pais: "br", idioma: "pt", location: "Recife,State of Pernambuco,Brazil" },
  { id: "us", label: "Estados Unidos", pais: "us", idioma: "en", location: "United States" },
  { id: "pt", label: "Portugal", pais: "pt", idioma: "pt", location: "Portugal" },
];

export type ConsultaSerp = { termo: string; dominio: string; regiao: string; dispositivo: "mobile" | "desktop" };
export type ResultadoSerp = { posicao: number; titulo: string; url: string };
export type MedicaoSerp = {
  id: string;
  consulta: ConsultaSerp;
  data: string;
  posicao: number | null;
  origem: "automatica" | "manual";
  resultados?: ResultadoSerp[];
};

export function hostSerp(valor: string) {
  try {
    const url = new URL(valor.includes("://") ? valor : `https://${valor}`);
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || !url.hostname.includes(".")) return "";
    return url.hostname.toLowerCase().replace(/^www\./, "").replace(/\.$/, "");
  } catch {
    return "";
  }
}

export function validarConsulta(valores: Partial<ConsultaSerp>): ConsultaSerp | null {
  const termo = typeof valores.termo === "string" ? valores.termo.trim().replace(/\s+/g, " ") : "";
  const dominio = typeof valores.dominio === "string" && valores.dominio.length <= 2048 ? hostSerp(valores.dominio.trim()) : "";
  if (!termo || termo.length > 160 || !dominio || !regioesSerp.some((r) => r.id === valores.regiao)) return null;
  if (valores.dispositivo !== "mobile" && valores.dispositivo !== "desktop") return null;
  return { termo, dominio, regiao: valores.regiao!, dispositivo: valores.dispositivo };
}

export function chaveSerp(consulta: ConsultaSerp) {
  return JSON.stringify([consulta.termo.toLowerCase(), consulta.dominio, consulta.regiao, consulta.dispositivo]);
}
