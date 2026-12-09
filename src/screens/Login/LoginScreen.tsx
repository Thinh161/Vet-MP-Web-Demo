import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useDispatch, useSelector } from "react-redux";

import AuthCard from "../../components/auth/AuthCard";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";

import { AppDispatch, RootState } from "../../redux/store";
import { loginThunk } from "../../redux/slices/login.slice";
import { DEMO_CREDENTIALS, isMockApiEnabled } from "../../mock/mockApi";
import styles from "./login.style";

const LoginScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation<any>();

  // 1. Lấy trạng thái từ Redux store
  const { loading, error } = useSelector(
    (state: RootState) => state.login
  );

  const [identifier, setIdentifier] = useState(
    isMockApiEnabled ? DEMO_CREDENTIALS.email : ""
  );
  const [password, setPassword] = useState(
    isMockApiEnabled ? DEMO_CREDENTIALS.password : ""
  );

  // 2. Hàm xử lý logic Đăng nhập kèm điều hướng thành công
  const performLogin = async (loginIdentifier: string, loginPassword: string) => {
    if (!loginIdentifier || !loginPassword) return;

    // dispatch(loginThunk) trả về một promise. .unwrap() giúp bóc tách kết quả trực tiếp
    try {
      const result = await dispatch(
        loginThunk({
          identifier: loginIdentifier,
          password: loginPassword,
        })
      ).unwrap();

      // Nếu đăng nhập thành công (không nhảy vào catch), điều hướng đến MainTabs
      if (result) {
        // Sử dụng reset để xóa lịch sử các màn hình trước đó, tránh việc bấm nút Back quay lại màn Login
        navigation.reset({
          index: 0,
          routes: [{ name: "MainTabs" }],
        });
      }
    } catch (err) {
      // Lỗi đã được slice xử lý và đẩy vào biến `error` ở trên selector, không cần ghi đè ở đây
      console.log("Login failed:", err);
    }
  };

  const handleLogin = () => performLogin(identifier, password);

  const handleQuickDemoLogin = () => {
    setIdentifier(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
    performLogin(DEMO_CREDENTIALS.email, DEMO_CREDENTIALS.password);
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBackground} />
      <View style={styles.middleBackground} />
      <View style={styles.bottomBackground} />

      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          <View style={styles.topSection}>
            <Text style={styles.clinicName}>VetCare</Text>
          </View>

          <View style={styles.formContainer}>
            <AuthCard>
              {isMockApiEnabled && (
                <View
                  style={{
                    backgroundColor: "#FFF5E4",
                    borderColor: "#E8C99B",
                    borderWidth: 1,
                    borderRadius: 12,
                    padding: 10,
                    marginBottom: 14,
                  }}
                >
                  <Text style={{ color: "#7F4900", fontWeight: "700", fontSize: 12 }}>
                    Demo Mode (Mock API)
                  </Text>
                  <Text style={{ color: "#6F593D", fontSize: 12, marginTop: 2 }}>
                    {DEMO_CREDENTIALS.email} / {DEMO_CREDENTIALS.password}
                  </Text>
                </View>
              )}

              <AuthInput
                label="EMAIL"
                placeholder="Enter your email"
                value={identifier}
                onChangeText={setIdentifier}
              />

              <AuthInput
                label="PASSWORD"
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />

              {/* Điều hướng sang màn hình Quên Mật Khẩu đã gộp */}
              <TouchableOpacity
                style={styles.forgotPassword}
                onPress={() => navigation.navigate("ForgetPassword")}
              >
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
              </TouchableOpacity>

              <View style={styles.divider} />

              {error && (
                <Text
                  style={{
                    color: "red",
                    marginBottom: 12,
                    textAlign: "center",
                  }}
                >
                  {error}
                </Text>
              )}

              <AuthButton
                title="Login"
                onPress={handleLogin}
                loading={loading}
              />

              {isMockApiEnabled && (
                <TouchableOpacity
                  onPress={handleQuickDemoLogin}
                  disabled={loading}
                  style={{
                    marginTop: 10,
                    paddingVertical: 11,
                    borderRadius: 20,
                    borderWidth: 1,
                    borderColor: "#465F4D",
                    alignItems: "center",
                  }}
                >
                  <Text style={{ color: "#465F4D", fontWeight: "700", fontSize: 14 }}>
                    Quick Demo Login
                  </Text>
                </TouchableOpacity>
              )}
            </AuthCard>

            <View style={styles.footer}>
              <Text style={styles.footerText}>Don't have an Account ? </Text>

              {/* Điều hướng sang màn hình Đăng ký */}
              <TouchableOpacity onPress={() => navigation.navigate("Register")}>
                <Text style={styles.footerLink}>Sign up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default LoginScreen;
