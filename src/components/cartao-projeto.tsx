import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Fontes, tema } from '@/constants/theme';
import { useIdioma } from '@/content/idioma';
import type { Projeto } from '@/content/projetos';

export function CartaoProjeto({ projeto }: { projeto: Projeto }) {
  const { t } = useIdioma();
  const [ativo, setAtivo] = useState(false);

  return (
    <Link href={{ pathname: '/projetos/[slug]', params: { slug: projeto.slug } }} asChild>
      <Pressable
        onHoverIn={() => setAtivo(true)}
        onHoverOut={() => setAtivo(false)}
        style={StyleSheet.flatten([
          estilos.cartao,
          { backgroundColor: tema.superficie, borderColor: ativo ? tema.azul : tema.linha },
        ])}>
        <Image source={projeto.imagem.arquivo} alt="" contentFit="cover" style={estilos.imagem} />
        <View style={estilos.corpo}>
          <Text role="heading" aria-level={3} style={[estilos.titulo, { color: tema.texto }]}>
            {t(projeto.titulo)}
          </Text>
          <Text style={[estilos.resumo, { color: tema.textoSuave }]}>{t(projeto.resumo)}</Text>
          <Text style={[estilos.resultado, { color: tema.texto }]}>{t(projeto.resultado)}</Text>
          <Text
            style={[
              estilos.abrir,
              { color: tema.azul, textDecorationLine: ativo ? 'underline' : 'none' },
            ]}>
            {t({ pt: 'Ver projeto', en: 'View project' })}
          </Text>
        </View>
      </Pressable>
    </Link>
  );
}

const estilos = StyleSheet.create({
  cartao: { flex: 1, borderWidth: 1.5, borderRadius: 12, overflow: 'hidden' },
  imagem: { width: '100%', aspectRatio: 1.6 },
  corpo: { flex: 1, padding: 24, gap: 10 },
  titulo: { fontFamily: Fontes.titulo, fontSize: 24, lineHeight: 29 },
  resumo: { fontFamily: Fontes.texto, fontSize: 16, lineHeight: 24 },
  resultado: { fontFamily: Fontes.forte, fontSize: 16, lineHeight: 23, marginBottom: 6 },
  abrir: { fontFamily: Fontes.forte, fontSize: 16, lineHeight: 24, marginTop: 'auto' },
});
