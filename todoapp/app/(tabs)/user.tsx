
import React from "react";
import { View, StyleSheet, TouchableOpacity, Text} from "react-native";
import { createUserStyles } from "@/assets/styles/user";
import useTheme from "@/hooks/useTheme";      

export default function ProfileCard() {
   const { toggleDarkMode, colors } = useTheme();    
    const styles = createUserStyles(colors);
    
  
  return (
 <View style={styles.container}>

      <Text style={styles.title}>Teste</Text>

      <View style={styles.avatar}>
        <Text style={styles.avatarText}>T</Text>
      </View>

      <View style={styles.badge}>
        <Text style={styles.badgeText}>Comum</Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Usuário desde</Text>
        <Text style={styles.infoText}>teste</Text>
        <Text style={styles.email}>@teste.com.br</Text>
      </View>

      <TouchableOpacity style={[styles.button, styles.passwordBtn]}>
        <Text style={styles.buttonText}>Alterar senha</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.blockBtn]}>
        <Text style={styles.buttonText}>Bloquear acesso</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.removeBtn]}>
        <Text style={styles.buttonText}>Remover</Text>
      </TouchableOpacity>

    </View>
  );
}
