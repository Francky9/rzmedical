// src/components/AccueilBannieres.jsx
import React from 'react';
import { Card, Typography, Button } from 'antd';
import { Link } from "react-router-dom";
import '../../css/New/New.css';

const { Title } = Typography;

const AccueilBannieres = () => {
  return (
    <div className="bannieres-container">
      <Card
        hoverable
        className="banniere-card"
        cover={
          <div className="banniere-cover">
            <img
              alt="Contact"
              src="/images/NewImg/test7.png"
              className="banniere-image"
            />
            <div className="banniere-overlay">
              <Title level={3} className="banniere-title">
                Tous nos produits
              </Title>
            <Link to="/prod">
              <Button
                type="primary"
                size="large"
                className="banniere-button"
                onClick={() => console.log('Ouvrir contact')}
              >
                produits
              </Button>
              </Link>
            </div>
          </div>
        }
      />

      <Card
        hoverable
        className="banniere-card"
        cover={
          <div className="banniere-cover">
            <img
              alt="Contact"
              src="/images/NewImg/contactez-moi.jpg"
              className="banniere-image"
            />
            <div className="banniere-overlay">
              <Title level={3} className="banniere-title">
                Contactez-Nous
              </Title>
              <Link to="/contacts">
              <Button
                type="primary"
                size="large"
                className="banniere-button"
                onClick={() => console.log('Ouvrir contact')}
              >
                Nous contacter
              </Button>
              </Link>
            </div>
          </div>
        }
      />
    </div>
  );
};

export default AccueilBannieres;