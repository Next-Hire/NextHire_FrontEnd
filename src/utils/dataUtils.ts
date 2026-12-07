// export function formatarDataNascimento(data?: string | null): string {
//     if(!data) 
//         return "Data não informada"

//      const [ano, mes, dia] = data.split("T")[0].split("-")
//      return `${dia}/${mes}/${dia}`
// }
 



export function formatarDataNascimento(data?: string | null): string {
  if (!data) return "Não informada";

  return new Date(data).toLocaleDateString("pt-BR", {
    timeZone: "UTC",
  });
}


// Use para PREENCHER o <input type="date" /> (página de edição)
export function formatarDataParaInput(data?: string | Date | null): string {
  if (!data) return "";

  if (data instanceof Date) {
    return isNaN(data.getTime()) ? "" : data.toISOString().split("T")[0];
  }

  // Converte "2000-05-20T00:00:00" para "2000-05-20"
  return data.includes("T") ? data.split("T")[0] : data;
}