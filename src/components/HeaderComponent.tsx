import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { GuideIcon } from "./icon/GuideIcon";

type Props = {
  title: string;
  showAddBtn?: boolean;
  onAddPress?: () => void;
  showCoachingBtn?: boolean;
  onCoachingPress?: () => void;
};

export default function HeaderComponent({
  title = "",
  showAddBtn = true,
  onAddPress = () => {},
  showCoachingBtn = false,
  onCoachingPress = () => {},
}: Props) {

  return (
    <View style={styles.container}>

      {showCoachingBtn && (
        <TouchableOpacity
          onPress={onCoachingPress}
          style={styles.coachingBtn}
        >
          <GuideIcon />
        </TouchableOpacity>
      )}

      <View style={styles.center}>
        <Text style={styles.title}>{title}</Text>
      </View>

      {showAddBtn && (
        <TouchableOpacity onPress={onAddPress} style={styles.addBtn}>
          <Text style={styles.addIcon}>＋</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 70,
    flexDirection: "row",
    justifyContent: "center",
    position: "relative",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },

  center: {
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "800",
    fontFamily: 'Roboto',
    textTransform: "uppercase",
    letterSpacing: 1.2,
  },

  addBtn: {
    position: "absolute",
    right: 22,
    top: "45%",
    transform: [{ translateY: -15 }],
    height: 36,
    width: 36,
    borderRadius: 36,
    borderWidth: 2,
    borderColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
  },
  addIcon: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "600",
    lineHeight: 22,
  },

  giftBtn: {
    position: "absolute",
    left: 22,
    top: "50%",
    transform: [{ translateY: -16 }],
    height: 36,
    width: 36,
    borderRadius: 36,
    borderWidth: 1,
    borderColor: "#ac0020ff",
    backgroundColor: "rgba(255,255,255,0.1)",
    justifyContent: "center",
    alignItems: "center",
  },
  giftText: {
    fontSize: 18,
    color: "#ac0020ff",
  },
  coachingBtn: {
    position: "absolute",
    left: 22,
    top: "50%",
    transform: [{ translateY: -16 }],
    height: 36,
    width: 36,
    justifyContent: "center",
    alignItems: "center",
  },
});
