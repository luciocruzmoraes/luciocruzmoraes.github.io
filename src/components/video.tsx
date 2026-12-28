import { useVideoPlayer, VideoView } from 'expo-video';
import { View, type StyleProp, type ViewStyle } from 'react-native';

type Props = { arquivo: number; descricao: string; style?: StyleProp<ViewStyle> };

/** Vídeo do projeto funcionando. Só toca quando a pessoa aperta o play. */
export function Video({ arquivo, descricao, style }: Props) {
  const player = useVideoPlayer(arquivo);

  return (
    <View role="group" aria-label={descricao}>
      <VideoView player={player} nativeControls contentFit="contain" style={style} />
    </View>
  );
}
