const digits = (v: string, max: number) => v.replace(/\D/g, "").slice(0, max);

export const maskPhone = (v: string) => {
  const d = digits(v, 11);
  if (d.length > 6) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  return d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
};
export const maskCpf = (v: string) =>
  digits(v, 11).replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})\.(\d{3})(\d)/, "$1.$2.$3").replace(/\.(\d{3})(\d)/, ".$1-$2");
export const maskCep = (v: string) => {
  const d = digits(v, 8);
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
};
export const maskCard = (v: string) => digits(v, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
export const maskExpiry = (v: string) => {
  const d = digits(v, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};
export const maskCvv = (v: string) => digits(v, 4);
