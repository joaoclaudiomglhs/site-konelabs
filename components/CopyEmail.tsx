import CopyButton from "@/components/CopyButton";

export default function CopyEmail({ email }: { email: string }) {
  return <CopyButton texto={email} rotulo="Copiar e-mail" rotuloCopiado="E-mail copiado" />;
}
