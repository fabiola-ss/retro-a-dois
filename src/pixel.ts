/* Eventos do Meta Pixel (o código base fica no <head> de cada página). */
type Fbq = (acao: "track", evento: string, params?: object) => void;

export function evento(nome: string, params?: object) {
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  try {
    fbq?.("track", nome, params);
  } catch {
    /* pixel bloqueado ou indisponível: segue sem rastrear */
  }
}
