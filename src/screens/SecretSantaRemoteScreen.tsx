import { useCallback, useState } from "react";
import { ScrollView, Share, StyleSheet, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { RootStackParamList } from "../navigation/Navigation";
import { trackSecretSantaRemoteSent } from "../services/analytics";
import { fetchOpened, slotMessage } from "../services/remoteSecretSanta";
import { loadSecretSanta, SecretSantaState } from "../services/secretSanta";
import { colors, radius, space } from "../theme";
import { Button, Header, Screen, Text } from "../ui";

type Props = NativeStackScreenProps<RootStackParamList, "SecretSantaRemote">;

/** Sorteo a distancia: un enlace por persona y quién ya lo abrió. */
export default function SecretSantaRemoteScreen({ navigation }: Props) {
  const [state, setState] = useState<SecretSantaState | null>(null);
  const [opened, setOpened] = useState<Record<string, boolean>>({});
  const [checking, setChecking] = useState(false);

  const refresh = useCallback(async (stored: SecretSantaState) => {
    if (!stored.remote) return;
    setChecking(true);
    setOpened(await fetchOpened(stored.remote));
    setChecking(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadSecretSanta().then((stored) => {
        if (!stored.remote) return navigation.goBack();
        setState(stored);
        refresh(stored);
      });
    }, [navigation, refresh])
  );

  if (!state?.remote) return <Screen glows={["nav", "vor"]}>{null}</Screen>;
  const remote = state.remote;

  const send = async (name: string) => {
    try {
      const result = await Share.share({ message: slotMessage(name, remote[name]) });
      if (result.action === Share.sharedAction) trackSecretSantaRemoteSent();
    } catch (error) {
      console.warn("Share failed:", error);
    }
  };

  const total = state.participants.length;
  const openedCount = state.participants.filter((p) => opened[p]).length;

  return (
    <Screen glows={["nav", "vor"]}>
      <Header title="Santa secreto (Amigo secreto)" leading="close" onLeadingPress={navigation.goBack} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text variant="title" style={styles.center}>
          Envía su enlace a cada uno
        </Text>
        <Text variant="body" color={colors.muted} style={styles.center}>
          Cada enlace se abre una sola vez y vence en 30 días. No mires los de los demás: la app tampoco los muestra.
        </Text>
        <Text variant="caption" style={styles.center}>
          {openedCount} de {total} ya abrieron
        </Text>

        <View style={styles.list}>
          {state.participants.map((name) => (
            <View key={name} style={styles.row}>
              <View style={styles.rowText}>
                <Text variant="label" numberOfLines={1}>
                  {name}
                </Text>
                <Text variant="caption" color={opened[name] ? colors.nav : colors.muted}>
                  {opened[name] ? "Ya abrió su enlace" : "Aún no abre su enlace"}
                </Text>
              </View>
              <Button label="Enviar" accent="nav" size="small" onPress={() => send(name)} />
            </View>
          ))}
        </View>

        <Button
          label={checking ? "Revisando…" : "Actualizar quién abrió"}
          variant="ghost"
          disabled={checking}
          onPress={() => refresh(state)}
        />
        <Button label="Salir" variant="ghost" onPress={navigation.popToTop} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, gap: space.s4, paddingVertical: space.s4 },
  center: { textAlign: "center", alignSelf: "center" },
  list: { gap: space.s2 },
  row: {
    backgroundColor: colors.surface,
    borderRadius: radius.button,
    minHeight: 64,
    paddingHorizontal: space.s4,
    paddingVertical: space.s2,
    flexDirection: "row",
    alignItems: "center",
    gap: space.s3,
  },
  rowText: { flex: 1 },
});
