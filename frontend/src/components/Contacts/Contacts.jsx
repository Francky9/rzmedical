// src/components/Contact/Contact.jsx
import React, { useState } from "react";
import { Form, Input, Button, Card, Row, Col, message } from "antd";
import {
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
  ClockCircleOutlined,
  SendOutlined,
} from "@ant-design/icons";
import "../../css/Contacts/Contacts.css"; // ← Nouveau style glassmorphism + moderne

const { TextArea } = Input;

const Contact = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const onFinish = (values) => {
    setLoading(true);
    // TODO: ici appel API réel vers Symfony
    console.log("Formulaire envoyé :", values);

    setTimeout(() => {
      message.success(
        "Message bien envoyé ! Nous vous répondrons sous 24-48h.",
        4
      );
      form.resetFields();
      setLoading(false);
    }, 1800);
  };

  return (
    <section className="contact-hero">
      <div className="container">
        <div className="header-text">
          <h1>Restons en contact</h1>
          <p className="subtitle">
            Notre équipe est à votre écoute pour toute question sur nos équipements médicaux.
          </p>
        </div>

        <div className="contact-grid">
          {/* Colonne Infos - Glassmorphism cards */}
          <div className="info-column glass-panel">
            <div className="info-header">
              <span className="badge-modern">Nos Coordonnées</span>
            </div>

            <div className="info-item">
              <PhoneOutlined className="info-icon phone" />
              <div>
                <h4>Téléphone</h4>
                <p>+261 38 82 180 33</p>
              </div>
            </div>

            <div className="info-item">
              <MailOutlined className="info-icon email" />
              <div>
                <h4>Email</h4>
                <p>administration@rz-medicalequipment.com</p>
              </div>
            </div>

            <div className="info-item">
              <EnvironmentOutlined className="info-icon location" />
              <div>
                <h4>Adresse</h4>
                <p>
                  Manakambahiny, Antananarivo 101<br />
                  Lot VU 295
                </p>
              </div>
            </div>

            <div className="info-item">
              <ClockCircleOutlined className="info-icon hours" />
              <div>
                <h4>Horaires</h4>
                <p>
                  Lun - Ven : 08h00 - 17h00<br />
                  Sam : 08h00 - 12h00
                </p>
              </div>
            </div>
          </div>

          {/* Colonne Formulaire - Glassmorphism + focus UX */}
          <div className="form-column glass-panel">
            <div className="form-header">
              <span className="badge-modern">Envoyez-nous un message</span>
            </div>

            <Form
              form={form}
              layout="vertical"
              onFinish={onFinish}
              className="modern-form"
            >
              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item
                    name="nom"
                    label="Nom complet"
                    rules={[{ required: true, message: "Ce champ est requis" }]}
                  >
                    <Input placeholder="Votre nom complet" size="large" />
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item
                    name="email"
                    label="Email professionnel"
                    rules={[
                      { required: true, message: "Email requis" },
                      { type: "email", message: "Format email invalide" },
                    ]}
                  >
                    <Input placeholder="exemple@domaine.com" size="large" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item name="telephone" label="Téléphone (optionnel)">
                    <Input placeholder="+261 ..." size="large" />
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item
                    name="sujet"
                    label="Sujet"
                    rules={[{ required: true, message: "Précisez le sujet" }]}
                  >
                    <Input placeholder="Demande de devis / SAV / Autre" size="large" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                name="message"
                label="Votre message"
                rules={[{ required: true, message: "N'oubliez pas votre message" }]}
              >
                <TextArea
                  rows={5}
                  placeholder="Décrivez votre besoin (type d'appareil, quantité, urgence...)"
                  size="large"
                />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  icon={<SendOutlined />}
                  loading={loading}
                  block
                  className="submit-btn-modern"
                >
                  Envoyer mon message
                </Button>
              </Form.Item>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;