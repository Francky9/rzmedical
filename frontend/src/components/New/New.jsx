// src/components/AccueilBannieres.jsx
import React from 'react';
import { Card, Typography, Button } from 'antd';
import { Link } from "react-router-dom";
import '../../css/New/New.css';

const { Title } = Typography;

const AccueilBannieres = () => {
  return (
    <div className="bannieres-container">
      <Link to="/prod">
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
              </div>
            </div>
          }
        />
      </Link>

      <Link to="/contacts">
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
              </div>
            </div>
          }
        />
      </Link>
    </div>
  );
};

export default AccueilBannieres;