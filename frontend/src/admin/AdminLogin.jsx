import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  Form,
  Input,
  Button,
  Alert,
  Typography,
  Spin,
} from "antd";
import { LockOutlined, UserOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

const API_BASE_URL = "http://localhost:8000";

export default function AdminLogin() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          rztest: values.rztest.trim(),
          password: values.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Identifiants incorrects"
        );
      }

      if (!data.token) {
        throw new Error("Aucun token reçu");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("admin", "true");

      navigate("/admin/products", { replace: true });
    } catch (err) {
      setError(err.message || "Erreur de connexion");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        position: "relative",
        overflow: "hidden",
        padding: "20px",
      }}
    >
      {/* Fond */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 30% 70%, rgba(255,255,255,0.08) 0%, transparent 50%)",
          animation: "pulse 12s infinite alternate",
          pointerEvents: "none",
        }}
      />

      <Card
        style={{
          width: "100%",
          maxWidth: 420,
          border: "none",
          borderRadius: 20,
          backdropFilter: "blur(16px)",
          background: "rgba(255, 255, 255, 0.12)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
          padding: "32px 24px",
          color: "white",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <Title level={3} style={{ color: "white", margin: 0, letterSpacing: 1 }}>
            Espace Administrateur
          </Title>
          <Text style={{ color: "rgba(255,255,255,0.75)" }}>
            Connexion sécurisée
          </Text>
        </div>

        {error && (
          <Alert
            message={error}
            type="error"
            showIcon
            closable
            style={{ marginBottom: 24, background: "rgba(255,255,255,0.15)", border: "none", color: "white" }}
          />
        )}

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item
            name="rztest"
            rules={[
              { required: true, message: "Identifiant requis" },
              { whitespace: true, message: "Ne peut pas être vide" },
            ]}
          >
            <Input
              prefix={<UserOutlined style={{ color: "rgba(255,255,255,0.6)" }} />}
              placeholder="Identifiant (rzMedical)"
              size="large"
              disabled={loading}
              style={{
                background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.3)",
                color: "white",
                borderRadius: 10,
              }}
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "Mot de passe requis" }]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: "rgba(255,255,255,0.6)" }} />}
              placeholder="Mot de passe"
              size="large"
              disabled={loading}
              style={{
                background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.3)",
                color: "white",
                borderRadius: 10,
              }}
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              size="large"
              style={{
                height: 50,
                fontSize: 16,
                fontWeight: 600,
                borderRadius: 12,
                background: "linear-gradient(90deg, #4f46e5, #7c3aed)",
                border: "none",
                boxShadow: "0 4px 15px rgba(79,70,229,0.4)",
              }}
            >
              {loading ? <Spin size="small" /> : "Se connecter"}
            </Button>
          </Form.Item>

          <div style={{ textAlign: "center" }}>
            <Text style={{ color: "rgba(255,255,255,0.6)", fontSize: 13 }}>
              Accès strictement réservé
            </Text>
          </div>
        </Form>
      </Card>

      {/* Animation CSS  */}
      <style jsx global>{`
        @keyframes pulse {
          0% { opacity: 0.4; transform: scale(1); }
          100% { opacity: 0.15; transform: scale(1.3); }
        }
      `}</style>
    </div>
  );
}