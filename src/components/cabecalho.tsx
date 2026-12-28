import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Fontes, tema } from '@/constants/theme';
import { useIdioma, type Bilingue, type Idioma } from '@/content/idioma';
import { perfil } from '@/content/perfil';

import { Faixa } from './pagina';

const idiomas: { id: Idioma; sigla: string; nome: string }[] = [
  { id: 'pt', sigla: 'PT', nome: 'Português' },
  { id: 'en', sigla: 'EN', nome: 'English' },
];

/** Nome ou link de voltar, e a escolha de idioma. */
export function Cabecalho({ voltar }: { voltar?: Bilingue }) {
  const { idioma, mudarIdioma, t } = useIdioma();
  const { top } = useSafeAreaInsets();

  return (
    <Faixa style={[estilos.linha, { paddingTop: top + 20 }]}>
      <Link href="/" dismissTo style={estilos.nome}>
        {voltar ? `← ${t(voltar)}` : perfil.nome}
      </Link>
      <View role="radiogroup" aria-label={t({ pt: 'Idioma', en: 'Language' })} style={estilos.idiomas}>
        {idiomas.map(({ id, sigla, nome }) => (
          <Pressable
            key={id}
            role="radio"
            aria-checked={idioma === id}
            aria-label={nome}
            onPress={() => mudarIdioma(id)}
            style={[estilos.idioma, idioma === id && { backgroundColor: tema.texto }]}>
            <Text style={[estilos.sigla, idioma === id && { color: tema.tinta }]}>{sigla}</Text>
          </Pressable>
        ))}
      </View>
    </Faixa>
  );
}

const estilos = StyleSheet.create({
  linha: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 16 },
  nome: { fontFamily: Fontes.forte, fontSize: 17, lineHeight: 24, color: tema.texto, paddingVertical: 10 },
  idiomas: { flexDirection: 'row', gap: 4 },
  idioma: { minWidth: 44, minHeight: 44, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  sigla: { fontFamily: Fontes.forte, fontSize: 15, color: tema.texto },
});
