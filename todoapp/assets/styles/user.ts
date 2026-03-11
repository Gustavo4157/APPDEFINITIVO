import { ColorScheme } from "@/hooks/useTheme";
import { StyleSheet } from "react-native";

export const createUserStyles = (colors: ColorScheme) => {
  const styles = StyleSheet.create({
   container: {
    flex: 1,
    backgroundColor: "#e5e5e5",
    alignItems: "center",
    paddingTop: 40,
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 20,
    color: "#555",
    alignSelf: "flex-start",
    marginBottom: 10,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#f26522",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 10,
  },

  avatarText: {
    color: "#fff",
    fontSize: 50,
    fontWeight: "bold",
  },

  badge: {
    backgroundColor: "#ddd",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 20,
  },

  badgeText: {
    fontSize: 12,
    color: "#555",
  },

  infoBox: {
    width: "100%",
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 15,
    marginBottom: 20,
    alignItems: "center",
  },

  infoTitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
  },

  infoText: {
    fontSize: 16,
    color: "#444",
  },

  email: {
    fontSize: 14,
    color: "#777",
  },

  button: {
    width: "100%",
    padding: 14,
    borderRadius: 4,
    alignItems: "center",
    marginBottom: 10,
  },

  passwordBtn: {
    backgroundColor: "#22a67a",
  },

  blockBtn: {
    backgroundColor: "#ff8c3a",
  },

  removeBtn: {
    backgroundColor: "#e85c5c",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
return styles 

}