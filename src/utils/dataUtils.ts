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