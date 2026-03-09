import { useState, useEffect } from "react";
import {
  Typography,
  Alert,
  Spin,
  Card,
  Form,
  Input,
  Upload,
  Button,
  Space,
  Table,
  Row,
  Col,
  Empty,
  message,
} from "antd";
import {
  UploadOutlined,
  EditOutlined,
  PlusOutlined,
  DeleteOutlined,
  LoadingOutlined,
} from "@ant-design/icons";

const API_BASE_URL = "http://localhost:8000";

export default function ProductsAdmin() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [form] = Form.useForm();
  const [formData, setFormData] = useState({
    nom: "",
    reference: "",
    prix: "",
    description: "",
    categorie: "",
    image: null,
  });
  const [editingId, setEditingId] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/products`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          throw new Error("Session expirée – veuillez vous reconnecter");
        }
        throw new Error("Erreur lors du chargement des produits");
      }

      const data = await res.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
      message.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFile = ({ fileList }) => {
    const file = fileList[fileList.length - 1];
    if (file?.originFileObj) {
      setFormData((prev) => ({ ...prev, image: file.originFileObj }));
    } else {
      setFormData((prev) => ({ ...prev, image: null }));
    }
  };

  const handleSubmit = async (values) => {
    setLoading(true);
    setError(null);

    const isEdit = !!editingId;
    const fd = new FormData();

    fd.append("nom", values.nom);
    fd.append("reference", values.reference);
    fd.append("prix", values.prix);
    fd.append("description", values.description || "");
    fd.append("categorie", values.categorie);

    if (formData.image instanceof File) {
      fd.append("image", formData.image);
    }

    if (isEdit) {
      fd.append("_method", "PUT");
    }

    const url = isEdit
      ? `${API_BASE_URL}/api/products/${editingId}`
      : `${API_BASE_URL}/api/products`;

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: fd,
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || "Erreur lors de l'enregistrement");
      }

      message.success(isEdit ? "Produit modifié !" : "Produit ajouté !");
      setFormData({
        nom: "",
        reference: "",
        prix: "",
        description: "",
        categorie: "",
        image: null,
      });
      setEditingId(null);
      form.resetFields();
      fetchProducts();
    } catch (err) {
      setError(err.message);
      message.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    const values = {
      nom: product.nom || "",
      reference: product.reference || "",
      prix: String(product.prix || ""),
      description: product.description || "",
      categorie: product.categorie || "",
    };

    setFormData((prev) => ({ ...prev, ...values, image: null }));
    setEditingId(product.id);
    form.setFieldsValue(values);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce produit ?")) return;

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/products/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Échec de la suppression");

      message.success("Produit supprimé");
      fetchProducts();
    } catch (err) {
      setError(err.message);
      message.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: "Image",
      dataIndex: "image",
      width: 80,
      render: (image) =>
        image ? (
          <img
            src={`${API_BASE_URL}${image}`}
            alt="Produit"
            style={{
              width: 60,
              height: 60,
              objectFit: "cover",
              borderRadius: 8,
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
            onError={(e) => (e.target.src = "https://via.placeholder.com/60?text=?")}
          />
        ) : (
          "—"
        ),
    },
    { title: "Nom", dataIndex: "nom", ellipsis: true },
    { title: "Référence", dataIndex: "reference" },
    {
      title: "Prix",
      dataIndex: "prix",
      render: (prix) => (prix ? `${Number(prix).toLocaleString("fr-FR")} Ar` : "—"),
    },
    { title: "Catégorie", dataIndex: "categorie", render: (val) => val || "—" },
    {
      title: "Actions",
      width: 160,
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            size="small"
            style={{ borderRadius: 8 }}
          />
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
            size="small"
            style={{ borderRadius: 8 }}
          />
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: "24px", background: "#f8fafc", minHeight: "100%" }}>
      <Typography.Title level={2} style={{ marginBottom: 32, color: "#1e293b" }}>
        Gestion des Produits
      </Typography.Title>

      {error && (
        <Alert
          message="Erreur"
          description={error}
          type="error"
          showIcon
          closable
          style={{ marginBottom: 24, borderRadius: 12 }}
        />
      )}

      {/* Formulaire moderne */}
      <Card
        style={{
          marginBottom: 32,
          borderRadius: 16,
          boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
          backdropFilter: "blur(8px)",
          background: "rgba(255,255,255,0.9)",
          border: "1px solid rgba(226,232,240,0.8)",
        }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={formData}
        >
          <Row gutter={[16, 16]}>
            <Col xs={24} md={12}>
              <Form.Item
                label="Nom du produit"
                name="nom"
                rules={[{ required: true, message: "Obligatoire" }]}
              >
                <Input placeholder="Ex: Nom du produit" size="large" />
              </Form.Item>
            </Col>

            <Col xs={24} md={12}>
              <Form.Item
                label="Référence"
                name="reference"
                rules={[{ required: true, message: "Obligatoire" }]}
              >
                <Input placeholder="Ex: RZ-500-X" size="large" />
              </Form.Item>
            </Col>

            <Col xs={24} md={12}>
              <Form.Item
                label="Prix (Ar)"
                name="prix"
                rules={[{ required: true, message: "Obligatoire" }]}
              >
                <Input type="number" step="0.01" placeholder="25000" size="large" />
              </Form.Item>
            </Col>

            <Col xs={24} md={12}>
              <Form.Item
                label="Catégorie"
                name="categorie"
                rules={[{ required: true, message: "Obligatoire" }]}
              >
                <Input placeholder="Ex: Matériel médical..." size="large" />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Description" name="description">
                <Input.TextArea rows={3} placeholder="Détails du produit..." />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Image">
                <Upload
                  beforeUpload={() => false}
                  onChange={handleFile}
                  accept="image/*"
                  maxCount={1}
                  listType="picture-card"
                  showUploadList={{ showPreviewIcon: true, showRemoveIcon: true }}
                >
                  <div>
                    <UploadOutlined style={{ fontSize: 24 }} />
                    <div style={{ marginTop: 8 }}>
                      {editingId ? "Changer image" : "Ajouter image"}
                    </div>
                  </div>
                </Upload>

                {editingId && !formData.image && products.find((p) => p.id === editingId)?.image && (
                  <div style={{ marginTop: 16 }}>
                    <img
                      src={`${API_BASE_URL}${products.find((p) => p.id === editingId).image}`}
                      alt="Image actuelle"
                      style={{
                        maxWidth: 140,
                        borderRadius: 12,
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                      }}
                    />
                  </div>
                )}
              </Form.Item>
            </Col>
          </Row>

          <Space size="middle" style={{ marginTop: 24 }}>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              icon={editingId ? <EditOutlined /> : <PlusOutlined />}
              size="large"
              style={{
                height: 48,
                padding: "0 32px",
                borderRadius: 12,
                fontWeight: 600,
              }}
            >
              {editingId ? "Modifier" : "Ajouter"}
            </Button>

            {editingId && (
              <Button
                danger
                size="large"
                onClick={() => {
                  setEditingId(null);
                  setFormData({ ...formData, image: null });
                  form.resetFields();
                }}
                style={{ height: 48, borderRadius: 12 }}
              >
                Annuler
              </Button>
            )}
          </Space>
        </Form>
      </Card>

      {/* Tableau */}
      {loading ? (
        <div style={{ textAlign: "center", padding: "80px 0" }}>
          <Spin indicator={<LoadingOutlined spin style={{ fontSize: 48, color: "#3b82f6" }} />} />
          <p style={{ marginTop: 24, color: "#64748b" }}>Chargement des produits...</p>
        </div>
      ) : products.length > 0 ? (
        <Table
          dataSource={products}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 8 }}
          scroll={{ x: "max-content" }}
          style={{ background: "white", borderRadius: 16, overflow: "hidden" }}
          rowClassName={() => "hover-row"}
        />
      ) : (
        <Empty
          description="Aucun produit pour le moment"
          style={{ margin: "100px 0", color: "#94a3b8" }}
        />
      )}

      {/* CSS inline hover*/}
      <style jsx global>{`
        .hover-row:hover > td {
          background: rgba(59, 130, 246, 0.05) !important;
          transition: background 0.3s ease;
        }
      `}</style>
    </div>
  );
}