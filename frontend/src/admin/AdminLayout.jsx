import { Navigate, Outlet, Link } from "react-router-dom";
import {
  Layout,
  Menu,
  Button,
  Typography,
  theme,
} from "antd";
import {
  LogoutOutlined,
  ShoppingOutlined,
} from "@ant-design/icons";

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

export default function AdminLayout() {
  const {
    token: { colorBgContainer, borderRadiusLG, colorPrimary },
  } = theme.useToken();

  const isAdmin = localStorage.getItem("admin");

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = () => {
    localStorage.removeItem("admin");
    localStorage.removeItem("token");
    window.location.href = "/admin/login";
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <Sider
        width={260}
        theme="dark"
        style={{
          overflow: "auto",
          height: "100vh",
          position: "fixed",
          left: 0,
          top: 0,
          bottom: 0,
          background: "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)",
          borderRight: "1px solid rgba(255,255,255,0.08)",
          backdropFilter: "blur(8px)",
          boxShadow: "4px 0 20px rgba(0,0,0,0.4)",
        }}
      >
        <div
          style={{
            padding: "24px 16px",
            textAlign: "center",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <Title level={4} style={{ color: "#a5b4fc", margin: 0, letterSpacing: 1 }}>
            RZ Admin
          </Title>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginTop: 4 }}>
            Espace sécurisé
          </div>
        </div>

        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={["products"]}
          style={{
            background: "transparent",
            borderRight: "none",
            marginTop: 16,
          }}
          items={[
            {
              key: "products",
              icon: <ShoppingOutlined style={{ fontSize: 18 }} />,
              label: (
                <Link to="/admin/products" style={{ fontSize: 15 }}>
                  Gestion Produits
                </Link>
              ),
            },
          ]}
          itemStyle={{
            transition: "all 0.3s ease",
          }}
        />

        {/* Bouton déconnexion */}
        <div
          style={{
            position: "absolute",
            bottom: 24,
            left: 16,
            right: 16,
          }}
        >
          <Button
            danger
            icon={<LogoutOutlined />}
            block
            size="large"
            onClick={handleLogout}
            style={{
              height: 48,
              fontSize: 15,
              fontWeight: 500,
              borderRadius: 12,
              background: "rgba(239,68,68,0.15)",
              border: "1px solid rgba(239,68,68,0.4)",
              color: "#fca5a5",
              backdropFilter: "blur(8px)",
            }}
          >
            Déconnexion
          </Button>
        </div>
      </Sider>

      {/* Contenu principal */}
      <Layout style={{ marginLeft: 260 }}>
        {/* Header*/}
        <Header
          style={{
            padding: "0 32px",
            background: "linear-gradient(90deg, #1e40af 0%, #3b82f6 100%)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: "white",
          }}
        >
          <Title level={4} style={{ color: "white", margin: 0 }}>
            Tableau de bord
          </Title>

          <div style={{ fontSize: 14, opacity: 0.9 }}>
            {new Date().toLocaleDateString("fr-MG", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </Header>

        {/* Contenu */}
        <Content
          style={{
            margin: "32px",
            padding: "32px",
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
            minHeight: 280,
            boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
            overflow: "auto",
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}